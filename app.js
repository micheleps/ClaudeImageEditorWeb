// ============================================
// STATE MANAGEMENT
// ============================================

const state = {
    apiKey: null,
    messages: [],
    currentImage: null,
    isLoading: false,
    deferredPrompt: null
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    setupPWA();
});

function initializeApp() {
    // Check for saved API key
    const savedKey = localStorage.getItem('claude_api_key');
    
    if (savedKey) {
        state.apiKey = savedKey;
        showScreen('chatScreen');
    } else {
        showScreen('setupScreen');
    }
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Setup screen
    document.getElementById('saveApiKeyBtn').addEventListener('click', saveApiKey);
    document.getElementById('apiKeyInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveApiKey();
    });
    
    // Chat screen
    document.getElementById('imageBtn').addEventListener('click', () => {
        document.getElementById('imageInput').click();
    });
    
    document.getElementById('imageInput').addEventListener('change', handleImageSelect);
    document.getElementById('removeImageBtn').addEventListener('click', removeImage);
    document.getElementById('sendBtn').addEventListener('click', sendMessage);
    
    const messageInput = document.getElementById('messageInput');
    messageInput.addEventListener('input', () => {
        adjustTextareaHeight();
        updateSendButton();
    });
    
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Menu
    document.getElementById('menuBtn').addEventListener('click', openMenu);
    document.getElementById('closeMenuBtn').addEventListener('click', closeMenu);
    document.getElementById('menuOverlay').addEventListener('click', (e) => {
        if (e.target.id === 'menuOverlay') closeMenu();
    });
    
    document.getElementById('newChatBtn').addEventListener('click', newChat);
    document.getElementById('changeApiKeyBtn').addEventListener('click', changeApiKey);
    document.getElementById('installBtn')?.addEventListener('click', installPWA);
    
    // Example prompts
    document.querySelectorAll('.example-prompt').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const prompt = e.target.dataset.prompt;
            document.getElementById('messageInput').value = prompt;
            updateSendButton();
        });
    });
}

// ============================================
// API KEY MANAGEMENT
// ============================================

function saveApiKey() {
    const input = document.getElementById('apiKeyInput');
    const apiKey = input.value.trim();
    const errorDiv = document.getElementById('setupError');
    const btn = document.getElementById('saveApiKeyBtn');
    
    // Validate format
    const pattern = /^sk-ant-api03-[A-Za-z0-9_-]{95}$/;
    if (!pattern.test(apiKey)) {
        errorDiv.textContent = 'Formato de chave inválido. Deve começar com "sk-ant-api03-" e ter 107 caracteres.';
        errorDiv.classList.add('show');
        return;
    }
    
    // Show loading
    btn.querySelector('.btn-text').style.display = 'none';
    btn.querySelector('.btn-loader').style.display = 'inline-block';
    btn.disabled = true;
    errorDiv.classList.remove('show');
    
    // Simulate validation delay
    setTimeout(() => {
        localStorage.setItem('claude_api_key', apiKey);
        state.apiKey = apiKey;
        
        btn.querySelector('.btn-text').style.display = 'inline';
        btn.querySelector('.btn-loader').style.display = 'none';
        btn.disabled = false;
        
        showScreen('chatScreen');
    }, 800);
}

function changeApiKey() {
    if (confirm('Tem certeza que deseja trocar a API Key? O histórico de conversas será mantido.')) {
        localStorage.removeItem('claude_api_key');
        state.apiKey = null;
        closeMenu();
        showScreen('setupScreen');
        document.getElementById('apiKeyInput').value = '';
    }
}

// ============================================
// IMAGE HANDLING
// ============================================

function handleImageSelect(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione um arquivo de imagem válido.');
        return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('A imagem é muito grande. Por favor, use uma imagem menor que 5MB.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
        state.currentImage = {
            data: event.target.result.split(',')[1], // Base64 without prefix
            type: file.type
        };
        
        // Show preview
        const preview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImage');
        previewImg.src = event.target.result;
        preview.style.display = 'block';
        
        updateSendButton();
    };
    
    reader.readAsDataURL(file);
}

function removeImage() {
    state.currentImage = null;
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('imageInput').value = '';
    updateSendButton();
}

// ============================================
// MESSAGING
// ============================================

async function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text && !state.currentImage) return;
    if (state.isLoading) return;
    
    // Build message content
    const content = [];
    
    if (state.currentImage) {
        content.push({
            type: 'image',
            source: {
                type: 'base64',
                media_type: state.currentImage.type,
                data: state.currentImage.data
            }
        });
    }
    
    if (text) {
        content.push({
            type: 'text',
            text: text
        });
    }
    
    // Add user message to state
    const userMessage = {
        role: 'user',
        content: content,
        timestamp: new Date()
    };
    
    state.messages.push(userMessage);
    
    // Display user message
    displayMessage(userMessage);
    
    // Clear input
    input.value = '';
    adjustTextareaHeight();
    removeImage();
    updateSendButton();
    
    // Hide welcome message
    const welcomeMsg = document.querySelector('.welcome-message');
    if (welcomeMsg) welcomeMsg.style.display = 'none';
    
    // Show loading
    state.isLoading = true;
    const loadingMsg = displayLoadingMessage();
    
    try {
        // Call Claude API
        const response = await callClaudeAPI(state.messages);
        
        // Remove loading message
        loadingMsg.remove();
        
        // Add assistant message to state
        const assistantMessage = {
            role: 'assistant',
            content: response.content,
            timestamp: new Date()
        };
        
        state.messages.push(assistantMessage);
        
        // Display assistant message
        displayMessage(assistantMessage);
        
    } catch (error) {
        // Remove loading message
        loadingMsg.remove();
        
        // Display error
        displayErrorMessage(error.message);
    } finally {
        state.isLoading = false;
    }
}

async function callClaudeAPI(messages) {
    const apiMessages = messages.map(msg => ({
        role: msg.role,
        content: msg.content
    }));
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': state.apiKey,
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-5-20250929',
            max_tokens: 4096,
            messages: apiMessages
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Erro ao comunicar com a API');
    }
    
    return await response.json();
}

function displayMessage(message) {
    const container = document.getElementById('messagesContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${message.role}`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = message.role === 'user' ? 'V' : 'C';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    
    // Add images
    const images = message.content.filter(c => c.type === 'image');
    images.forEach(img => {
        const imgEl = document.createElement('img');
        imgEl.className = 'message-image';
        imgEl.src = `data:${img.source.media_type};base64,${img.source.data}`;
        bubbleDiv.appendChild(imgEl);
    });
    
    // Add text
    const texts = message.content.filter(c => c.type === 'text');
    if (texts.length > 0) {
        const textDiv = document.createElement('div');
        textDiv.textContent = texts.map(t => t.text).join('\n');
        bubbleDiv.appendChild(textDiv);
    }
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = formatTime(message.timestamp);
    
    contentDiv.appendChild(bubbleDiv);
    contentDiv.appendChild(timeDiv);
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    container.appendChild(messageDiv);
    scrollToBottom();
}

function displayLoadingMessage() {
    const container = document.getElementById('messagesContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant loading';
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = 'C';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    bubbleDiv.innerHTML = `
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
    `;
    
    contentDiv.appendChild(bubbleDiv);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    container.appendChild(messageDiv);
    scrollToBottom();
    
    return messageDiv;
}

function displayErrorMessage(errorText) {
    const container = document.getElementById('messagesContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = 'C';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    bubbleDiv.style.borderColor = 'var(--error)';
    bubbleDiv.innerHTML = `
        <div style="color: var(--error); font-weight: 600; margin-bottom: 0.5rem;">❌ Erro</div>
        <div>${errorText}</div>
    `;
    
    contentDiv.appendChild(bubbleDiv);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    container.appendChild(messageDiv);
    scrollToBottom();
}

// ============================================
// MENU FUNCTIONS
// ============================================

function openMenu() {
    document.getElementById('menuOverlay').classList.add('active');
}

function closeMenu() {
    document.getElementById('menuOverlay').classList.remove('active');
}

function newChat() {
    if (state.messages.length > 0) {
        if (confirm('Tem certeza que deseja iniciar uma nova conversa? O histórico atual será perdido.')) {
            state.messages = [];
            const container = document.getElementById('messagesContainer');
            container.innerHTML = `
                <div class="welcome-message">
                    <div class="welcome-icon">✨</div>
                    <h3>Bem-vindo ao Claude Image Editor</h3>
                    <p>Envie uma foto e descreva como gostaria de editá-la, ou converse normalmente comigo.</p>
                    <div class="example-prompts">
                        <button class="example-prompt" data-prompt="Remova o fundo desta imagem">
                            🖼️ Remover fundo
                        </button>
                        <button class="example-prompt" data-prompt="Melhore a iluminação e cores">
                            ✨ Melhorar cores
                        </button>
                        <button class="example-prompt" data-prompt="Adicione um pôr do sol no céu">
                            🌅 Mudar céu
                        </button>
                    </div>
                </div>
            `;
            
            // Re-attach event listeners to new example prompts
            container.querySelectorAll('.example-prompt').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const prompt = e.target.dataset.prompt;
                    document.getElementById('messageInput').value = prompt;
                    updateSendButton();
                });
            });
            
            closeMenu();
        }
    } else {
        closeMenu();
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function adjustTextareaHeight() {
    const textarea = document.getElementById('messageInput');
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 150) + 'px';
}

function updateSendButton() {
    const text = document.getElementById('messageInput').value.trim();
    const hasImage = state.currentImage !== null;
    const sendBtn = document.getElementById('sendBtn');
    
    sendBtn.disabled = !text && !hasImage;
}

function scrollToBottom() {
    const container = document.getElementById('messagesContainer');
    setTimeout(() => {
        container.scrollTop = container.scrollHeight;
    }, 100);
}

function formatTime(date) {
    return date.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// ============================================
// PWA SUPPORT
// ============================================

function setupPWA() {
    // Register service worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registrado:', reg))
            .catch(err => console.log('Erro no Service Worker:', err));
    }
    
    // Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        state.deferredPrompt = e;
        
        // Show install button
        const installBtn = document.getElementById('installBtn');
        if (installBtn) installBtn.style.display = 'flex';
    });
    
    window.addEventListener('appinstalled', () => {
        state.deferredPrompt = null;
        const installBtn = document.getElementById('installBtn');
        if (installBtn) installBtn.style.display = 'none';
    });
}

function installPWA() {
    if (!state.deferredPrompt) return;
    
    state.deferredPrompt.prompt();
    
    state.deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
            console.log('PWA instalado');
        }
        state.deferredPrompt = null;
        document.getElementById('installBtn').style.display = 'none';
    });
    
    closeMenu();
}
