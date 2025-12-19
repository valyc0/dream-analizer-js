// DreamWalker - Pure JavaScript App
// State Management
const state = {
    isRecording: false,
    isAnalyzing: false,
    recordingTime: 0,
    mediaRecorder: null,
    audioChunks: [],
    timerInterval: null,
    analysis: null,
    chatHistory: []
};

// DOM Elements
const elements = {
    recordBtn: null,
    recordingView: null,
    analysisView: null,
    errorMessage: null,
    statusText: null,
    micIcon: null,
    stopIcon: null,
    loadingSpinner: null,
    recordingRing: null,
    infoText: null,
    transcriptionText: null,
    interpretationText: null,
    visualPrompt: null,
    dreamImageContainer: null,
    dreamImage: null,
    generateImageBtn: null,
    chatMessages: null,
    chatForm: null,
    chatInput: null,
    chatSubmit: null,
    resetBtn: null
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('DreamWalker inizializzato');
    
    // Get DOM elements
    elements.recordBtn = document.getElementById('record-btn');
    elements.recordingView = document.getElementById('recording-view');
    elements.analysisView = document.getElementById('analysis-view');
    elements.errorMessage = document.getElementById('error-message');
    elements.statusText = document.getElementById('status-text');
    elements.micIcon = document.getElementById('mic-icon');
    elements.stopIcon = document.getElementById('stop-icon');
    elements.loadingSpinner = document.getElementById('loading-spinner');
    elements.recordingRing = document.getElementById('recording-ring');
    elements.infoText = document.getElementById('info-text');
    elements.transcriptionText = document.getElementById('transcription-text');
    elements.interpretationText = document.getElementById('interpretation-text');
    elements.visualPrompt = document.getElementById('visual-prompt');
    elements.dreamImageContainer = document.getElementById('dream-image-container');
    elements.dreamImage = document.getElementById('dream-image');
    elements.generateImageBtn = document.getElementById('generate-image-btn');
    elements.chatMessages = document.getElementById('chat-messages');
    elements.chatForm = document.getElementById('chat-form');
    elements.chatInput = document.getElementById('chat-input');
    elements.chatSubmit = document.getElementById('chat-submit');
    elements.resetBtn = document.getElementById('reset-btn');
    
    // Event listeners
    elements.recordBtn.addEventListener('click', toggleRecording);
    elements.generateImageBtn.addEventListener('click', generateImage);
    elements.chatForm.addEventListener('submit', handleChatSubmit);
    elements.resetBtn.addEventListener('click', reset);
    
    // Check Puter.js
    if (!window.puter) {
        showError('Puter.js non caricato. Ricarica la pagina.');
    }
});

// Recording Functions
async function toggleRecording() {
    if (state.isAnalyzing) return;
    
    if (!state.isRecording) {
        await startRecording();
    } else {
        stopRecording();
    }
}

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        state.mediaRecorder = new MediaRecorder(stream);
        state.audioChunks = [];
        
        state.mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                state.audioChunks.push(e.data);
            }
        };
        
        state.mediaRecorder.onstop = () => {
            const blob = new Blob(state.audioChunks, { type: 'audio/webm' });
            stream.getTracks().forEach(track => track.stop());
            handleRecordingComplete(blob);
        };
        
        state.mediaRecorder.start();
        state.isRecording = true;
        
        // Update UI
        elements.recordBtn.classList.remove('bg-dream-600', 'hover:bg-dream-500');
        elements.recordBtn.classList.add('bg-red-500', 'hover:bg-red-600', 'shadow-[0_0_30px_rgba(239,68,68,0.5)]', 'scale-110', 'recording-pulse');
        elements.micIcon.classList.add('hidden');
        elements.stopIcon.classList.remove('hidden');
        elements.recordingRing.classList.remove('hidden');
        
        // Start timer
        state.recordingTime = 0;
        state.timerInterval = setInterval(() => {
            state.recordingTime++;
            updateStatusText();
        }, 1000);
        updateStatusText();
        
    } catch (err) {
        console.error('Errore accesso microfono:', err);
        showError('È necessario l\'accesso al microfono per registrare il tuo sogno.');
    }
}

function stopRecording() {
    if (state.mediaRecorder && state.isRecording) {
        state.mediaRecorder.stop();
        state.isRecording = false;
        
        if (state.timerInterval) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
        }
        state.recordingTime = 0;
        
        // Reset UI
        elements.recordBtn.classList.add('bg-dream-600', 'hover:bg-dream-500');
        elements.recordBtn.classList.remove('bg-red-500', 'hover:bg-red-600', 'shadow-[0_0_30px_rgba(239,68,68,0.5)]', 'scale-110', 'recording-pulse');
        elements.stopIcon.classList.add('hidden');
        elements.micIcon.classList.remove('hidden');
        elements.recordingRing.classList.add('hidden');
    }
}

function updateStatusText() {
    if (state.isAnalyzing) {
        elements.statusText.textContent = 'Consultando l\'inconscio collettivo...';
        elements.statusText.className = 'text-dream-300 font-serif italic animate-pulse';
    } else if (state.isRecording) {
        const mins = Math.floor(state.recordingTime / 60);
        const secs = state.recordingTime % 60;
        elements.statusText.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        elements.statusText.className = 'text-xl font-mono text-red-400 font-bold animate-pulse';
    } else {
        elements.statusText.textContent = 'Tocca per iniziare a registrare';
        elements.statusText.className = 'text-dream-500 text-sm';
    }
}

// Analysis Functions
async function handleRecordingComplete(blob) {
    console.log('=== INIZIO ANALISI ===');
    console.log('Blob ricevuto:', blob);
    
    state.isAnalyzing = true;
    hideError();
    
    // Update UI
    elements.recordBtn.disabled = true;
    elements.recordBtn.classList.add('opacity-50', 'cursor-not-allowed');
    elements.micIcon.classList.add('hidden');
    elements.loadingSpinner.classList.remove('hidden');
    elements.infoText.classList.add('hidden');
    updateStatusText();
    
    try {
        console.log('Chiamata analyzeDreamAudio...');
        const result = await analyzeDreamAudio(blob);
        console.log('Risultato ricevuto:', result);
        
        state.analysis = result;
        showAnalysis(result);
        console.log('=== ANALISI COMPLETATA ===');
        
        // Avvia automaticamente la generazione dell'immagine
        console.log('Avvio automatico generazione immagine...');
        generateImage().catch(err => {
            console.error('Errore generazione automatica immagine:', err);
        });
        
    } catch (err) {
        console.error('=== ERRORE ANALISI ===');
        console.error('Errore completo:', err);
        showError(err.message || 'Impossibile analizzare il sogno. Per favore prova a registrare di nuovo.');
        
        // Reset UI
        elements.recordBtn.disabled = false;
        elements.recordBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        elements.loadingSpinner.classList.add('hidden');
        elements.micIcon.classList.remove('hidden');
        elements.infoText.classList.remove('hidden');
        
    } finally {
        console.log('=== FINE ===');
        state.isAnalyzing = false;
        updateStatusText();
    }
}

async function analyzeDreamAudio(audioBlob) {
    if (!window.puter) {
        throw new Error('Puter.js non è stato caricato correttamente');
    }
    
    try {
        console.log('Inizio trascrizione audio...');
        console.log('Dimensione blob:', audioBlob.size, 'bytes');
        
        // Step 1: Trascrivi l'audio
        const transcriptResult = await window.puter.ai.speech2txt(audioBlob);
        const transcription = transcriptResult.text || transcriptResult;
        
        console.log('Trascrizione completata:', transcription);
        
        if (!transcription || transcription.trim().length < 5) {
            throw new Error('Trascrizione troppo breve o vuota. Parla più chiaramente.');
        }
        
        // Step 2: Analizza il sogno
        console.log('Invio a Puter AI per analisi...');
        const analysisPrompt = `Sei un esperto analista di sogni empatico e saggio. 

Il sogno trascritto è: "${transcription}"

Fornisci un'interpretazione psicologica profonda e accessibile del sogno.
Analizza i simboli, le emozioni e i significati nascosti in modo naturale e diretto.
NON utilizzare terminologia tecnica junghiana o riferimenti ad archetipi specifici (Ombra, Anima/Animus, Sé, Persona, etc.).
Usa un linguaggio semplice, empatico e comprensibile. Rispondi in Italiano.`;

        const response = await window.puter.ai.chat(analysisPrompt, {
            model: 'gpt-4o',
            temperature: 0.8,
        });
        
        console.log('Risposta Puter AI completa:', response);
        
        // Estrai il testo dalla risposta
        let interpretation;
        if (typeof response === 'string') {
            interpretation = response;
        } else if (response?.text) {
            interpretation = response.text;
        } else if (response?.message?.content) {
            interpretation = response.message.content;
        } else if (response?.choices?.[0]?.message?.content) {
            interpretation = response.choices[0].message.content;
        } else {
            interpretation = JSON.stringify(response);
        }
        
        // Step 3: Genera prompt visivo
        const visualPromptRequest = `Basandoti su questo sogno: "${transcription}"

Crea un prompt dettagliato (in inglese) per generare un'immagine surrealista e artistica che catturi l'essenza emotiva del sogno. 
Il prompt deve essere una singola frase descrittiva e poetica.`;

        const visualResponse = await window.puter.ai.chat(visualPromptRequest, {
            model: 'gpt-4o',
            temperature: 0.9,
        });
        
        let visualPrompt;
        if (typeof visualResponse === 'string') {
            visualPrompt = visualResponse;
        } else if (visualResponse?.text) {
            visualPrompt = visualResponse.text;
        } else if (visualResponse?.message?.content) {
            visualPrompt = visualResponse.message.content;
        } else if (visualResponse?.choices?.[0]?.message?.content) {
            visualPrompt = visualResponse.choices[0].message.content;
        } else {
            visualPrompt = 'A surreal dreamscape with mysterious symbolism';
        }
        
        console.log('Interpretazione (string):', interpretation);
        console.log('Visual prompt (string):', visualPrompt);
        
        return {
            transcription: transcription,
            interpretation: interpretation,
            visualPrompt: visualPrompt,
        };
        
    } catch (err) {
        console.error('Errore completo nell\'analisi del sogno:', err);
        console.error('Dettagli:', err?.message, err?.stack);
        throw new Error(err.message || 'Impossibile analizzare l\'audio. Riprova.');
    }
}

// UI Functions
function showAnalysis(analysis) {
    // Hide recording view
    elements.recordingView.classList.add('hidden');
    
    // Show analysis view
    elements.analysisView.classList.remove('hidden');
    
    // Populate data
    elements.transcriptionText.textContent = `"${analysis.transcription}"`;
    elements.interpretationText.innerHTML = renderMarkdown(analysis.interpretation);
    
    // Popola il campo input con il prompt generato
    const promptInput = document.getElementById('image-prompt-input');
    if (promptInput) {
        promptInput.value = analysis.visualPrompt;
    }
    
    // Initialize chat
    state.chatHistory = [];
}

function renderMarkdown(text) {
    // Simple markdown renderer
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>')
        .replace(/^(.*)$/, '<p>$1</p>');
}

async function generateImage() {
    if (!state.analysis) return;
    
    // Ottieni il prompt dal campo input
    const promptInput = document.getElementById('image-prompt-input');
    const customPrompt = promptInput?.value?.trim();
    
    if (!customPrompt) {
        showError('Inserisci un prompt per generare l\'immagine');
        return;
    }
    
    elements.generateImageBtn.disabled = true;
    elements.generateImageBtn.textContent = 'Generazione in corso...';
    
    try {
        console.log('=== GENERAZIONE IMMAGINE ===');
        console.log('Prompt:', customPrompt);
        console.log('Puter disponibile:', !!window.puter);
        console.log('txt2img disponibile:', !!window.puter?.ai?.txt2img);
        
        if (!window.puter || !window.puter.ai || !window.puter.ai.txt2img) {
            throw new Error('Puter.js non è stato caricato correttamente. Ricarica la pagina.');
        }
        
        // La risposta di txt2img è direttamente un elemento <img>
        const image = await window.puter.ai.txt2img(customPrompt, {
            model: 'gpt-image-1',
            quality: 'low'
        });
        
        console.log('Immagine ricevuta:', image);
        console.log('Tipo:', image?.constructor?.name);
        console.log('Tag:', image?.tagName);
        
        if (!image || !image.src) {
            throw new Error('Risposta non valida dall\'API');
        }
        
        // Copia gli attributi dall'immagine ricevuta al nostro elemento
        elements.dreamImage.src = image.src;
        elements.dreamImage.alt = image.alt || 'Dream Visualization';
        elements.dreamImageContainer.classList.remove('hidden');
        
        // Cambia il testo del bottone per permettere rigenerazione
        elements.generateImageBtn.textContent = 'Rigenera Immagine';
        elements.generateImageBtn.disabled = false;
        
        console.log('=== IMMAGINE GENERATA CON SUCCESSO ===');
        
    } catch (err) {
        console.error('=== ERRORE GENERAZIONE IMMAGINE ===');
        console.error('Errore completo:', err);
        console.error('Tipo errore:', typeof err);
        console.error('Messaggio:', err?.message);
        console.error('Stack:', err?.stack);
        
        const errorMsg = err?.message || err?.toString() || 'Errore sconosciuto durante la generazione';
        showError('Impossibile generare l\'immagine: ' + errorMsg);
        elements.generateImageBtn.disabled = false;
        elements.generateImageBtn.textContent = 'Genera Immagine';
    }
}

async function handleChatSubmit(e) {
    e.preventDefault();
    
    const message = elements.chatInput.value.trim();
    if (!message || !state.analysis) return;
    
    // Add user message to UI
    addChatMessage('user', message);
    elements.chatInput.value = '';
    elements.chatSubmit.disabled = true;
    elements.chatSubmit.textContent = '...';
    
    try {
        // Add to history
        if (state.chatHistory.length === 0) {
            // First message, add system context
            state.chatHistory.push({
                role: 'system',
                content: `Sei un esperto analista di sogni empatico e saggio.
Hai appena analizzato il sogno di un utente.

Trascrizione del Sogno: "${state.analysis.transcription}"
Interpretazione Iniziale: "${state.analysis.interpretation}"

Il tuo obiettivo è rispondere alle domande dell'utente, esplorare i simboli e i significati del sogno in modo naturale e diretto.
NON fare riferimenti espliciti a Jung, archetipi junghiani o terminologia psicoanalitica specifica.Non devi mai riposndere con frasi tipo Nel contesto di un'interpretazione junghiana,
Mantieni un tono empatico, accessibile e di supporto. Rispondi sempre in Italiano. Usa Markdown per la formattazione.`
            });
        }
        
        state.chatHistory.push({
            role: 'user',
            content: message
        });
        
        // Get response
        const response = await window.puter.ai.chat(state.chatHistory, {
            model: 'gpt-4o',
            temperature: 0.8,
        });
        
        let responseText;
        if (typeof response === 'string') {
            responseText = response;
        } else if (response?.text) {
            responseText = response.text;
        } else if (response?.message?.content) {
            responseText = response.message.content;
        } else {
            responseText = 'Rimango in silenzio, riflettendo sulle tue parole...';
        }
        
        state.chatHistory.push({
            role: 'assistant',
            content: responseText
        });
        
        addChatMessage('assistant', responseText);
        
    } catch (err) {
        console.error('Errore chat:', err);
        addChatMessage('assistant', 'La connessione con l\'inconscio collettivo è stata interrotta. Per favore riprova.');
    } finally {
        elements.chatSubmit.disabled = false;
        elements.chatSubmit.textContent = 'Invia';
    }
}

function addChatMessage(role, text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = role === 'user' 
        ? 'bg-indigo-900/30 rounded-lg p-3 text-dream-100 text-sm'
        : 'bg-dream-900/30 rounded-lg p-3 text-dream-200 text-sm markdown-content';
    
    if (role === 'assistant') {
        messageDiv.innerHTML = renderMarkdown(text);
    } else {
        messageDiv.textContent = text;
    }
    
    elements.chatMessages.appendChild(messageDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function reset() {
    state.analysis = null;
    state.chatHistory = [];
    
    elements.analysisView.classList.add('hidden');
    elements.recordingView.classList.remove('hidden');
    elements.dreamImageContainer.classList.add('hidden');
    elements.generateImageBtn.classList.remove('hidden');
    elements.chatMessages.innerHTML = '<div class="text-dream-300 italic text-sm">Ho analizzato il tuo sogno. Quali simboli ti colpiscono? Chiedimi qualsiasi cosa sul loro significato profondo.</div>';
    
    elements.recordBtn.disabled = false;
    elements.recordBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    elements.loadingSpinner.classList.add('hidden');
    elements.micIcon.classList.remove('hidden');
    elements.infoText.classList.remove('hidden');
}

function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorMessage.classList.remove('hidden');
}

function hideError() {
    elements.errorMessage.classList.add('hidden');
}

console.log('✅ DreamWalker app.js caricato');
