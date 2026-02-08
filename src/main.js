// HeartMatch - Main JavaScript
// AI Companion for Foster Care Youth

// State management
let currentState = 'MA'; // Default to Massachusetts
let userProfile = null;
let conversationHistory = [];

// All 50 US States data
const US_STATES = [
    { code: 'AL', name: 'Alabama' },
    { code: 'AK', name: 'Alaska' },
    { code: 'AZ', name: 'Arizona' },
    { code: 'AR', name: 'Arkansas' },
    { code: 'CA', name: 'California' },
    { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' },
    { code: 'DE', name: 'Delaware' },
    { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' },
    { code: 'HI', name: 'Hawaii' },
    { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' },
    { code: 'IN', name: 'Indiana' },
    { code: 'IA', name: 'Iowa' },
    { code: 'KS', name: 'Kansas' },
    { code: 'KY', name: 'Kentucky' },
    { code: 'LA', name: 'Louisiana' },
    { code: 'ME', name: 'Maine' },
    { code: 'MD', name: 'Maryland' },
    { code: 'MA', name: 'Massachusetts' },
    { code: 'MI', name: 'Michigan' },
    { code: 'MN', name: 'Minnesota' },
    { code: 'MS', name: 'Mississippi' },
    { code: 'MO', name: 'Missouri' },
    { code: 'MT', name: 'Montana' },
    { code: 'NE', name: 'Nebraska' },
    { code: 'NV', name: 'Nevada' },
    { code: 'NH', name: 'New Hampshire' },
    { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' },
    { code: 'NY', name: 'New York' },
    { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' },
    { code: 'OH', name: 'Ohio' },
    { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' },
    { code: 'PA', name: 'Pennsylvania' },
    { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' },
    { code: 'SD', name: 'South Dakota' },
    { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' },
    { code: 'UT', name: 'Utah' },
    { code: 'VT', name: 'Vermont' },
    { code: 'VA', name: 'Virginia' },
    { code: 'WA', name: 'Washington' },
    { code: 'WV', name: 'West Virginia' },
    { code: 'WI', name: 'Wisconsin' },
    { code: 'WY', name: 'Wyoming' }
];

// National resources available in all states
const NATIONAL_RESOURCES = [
    {
        name: "988 Suicide & Crisis Lifeline",
        category: "crisis",
        description: "24/7 mental health crisis support. Call or text 988.",
        contact: "988",
        website: "https://988lifeline.org"
    },
    {
        name: "National Foster Care Youth Hotline",
        category: "crisis",
        description: "24/7 support line specifically for foster youth.",
        contact: "1-800-344-6000",
        website: "https://www.childwelfare.gov"
    },
    {
        name: "National Runaway Safeline",
        category: "crisis",
        description: "Crisis support and resources for youth.",
        contact: "1-800-786-2929",
        website: "https://www.1800runaway.org"
    },
    {
        name: "Crisis Text Line",
        category: "crisis",
        description: "Free 24/7 text support. Text HOME to 741741.",
        contact: "Text HOME to 741741",
        website: "https://www.crisistextline.org"
    },
    {
        name: "Foster Care to Success",
        category: "education",
        description: "Scholarships and support for foster youth pursuing higher education.",
        contact: "1-571-203-0270",
        website: "https://www.fc2success.org"
    },
    {
        name: "FosterClub",
        category: "support",
        description: "National network and resources for current and former foster youth.",
        contact: "1-503-717-1552",
        website: "https://www.fosterclub.com"
    },
    {
        name: "Job Corps",
        category: "employment",
        description: "Free education and career training for youth ages 16-24.",
        contact: "1-800-733-5627",
        website: "https://www.jobcorps.gov"
    },
    {
        name: "Covenant House",
        category: "housing",
        description: "Shelter and services for homeless and trafficked youth.",
        contact: "1-800-388-3888",
        website: "https://www.covenanthouse.org"
    },
    {
        name: "National Safe Place",
        category: "housing",
        description: "Immediate help for youth in crisis. Text SAFE and your location to 44357.",
        contact: "Text SAFE to 44357",
        website: "https://www.nationalsafeplace.org"
    },
    {
        name: "Youth.gov",
        category: "support",
        description: "Federal resources and programs for youth.",
        contact: "",
        website: "https://youth.gov"
    }
];

// Life skills data
const LIFE_SKILLS = [
    {
        id: "banking-101",
        title: "Opening a Bank Account",
        category: "financial",
        description: "Learn how to open your first bank account and manage your money.",
        steps: [
            "Gather required documents: ID (state ID, passport, or birth certificate), Social Security card, proof of address",
            "Research banks - look for accounts with no monthly fees and low minimum balances",
            "Visit the bank or apply online",
            "Make your first deposit (can be as little as $25)",
            "Set up direct deposit if you have a job",
            "Download the bank's app to track your money"
        ],
        resources: [
            "Many credit unions offer youth accounts with better rates",
            "Ask about fee waivers for students or young adults"
        ]
    },
    {
        id: "renting-101",
        title: "Renting Your First Apartment",
        category: "housing",
        description: "Everything you need to know about finding and securing housing.",
        steps: [
            "Determine your budget (rent should be less than 30% of income)",
            "Gather documents: pay stubs, ID, references, bank statements",
            "Search for apartments (Zillow, Apartments.com, local listings)",
            "Visit apartments in person - check for safety, working utilities, pests",
            "Read the lease carefully before signing",
            "Document the apartment condition at move-in with photos",
            "Set up utilities in your name"
        ],
        resources: [
            "Look for housing assistance programs for former foster youth",
            "Many states offer rental assistance for aging-out youth"
        ]
    },
    {
        id: "job-search",
        title: "Finding and Keeping a Job",
        category: "employment",
        description: "How to find employment and succeed in the workplace.",
        steps: [
            "Create a resume - include any experience, volunteer work, or skills",
            "Search job boards: Indeed, LinkedIn, state workforce agency",
            "Prepare for interviews: practice common questions, dress appropriately",
            "Follow up after applications and interviews",
            "Once hired: be punctual, communicate with your manager, ask questions"
        ],
        resources: [
            "Many workforce agencies have special programs for foster youth",
            "Ask about job training programs in your area"
        ]
    },
    {
        id: "healthcare",
        title: "Managing Your Healthcare",
        category: "health",
        description: "Understanding health insurance and taking care of your health.",
        steps: [
            "Know your coverage: Former foster youth qualify for Medicaid until age 26 in most states",
            "Find a primary care doctor and dentist",
            "Keep your insurance card with you",
            "Learn to schedule appointments and communicate with doctors",
            "Keep records of your medical history"
        ],
        resources: [
            "The Affordable Care Act extends Medicaid to former foster youth until 26",
            "Community health centers offer services on a sliding scale"
        ]
    },
    {
        id: "education",
        title: "Continuing Your Education",
        category: "education",
        description: "Options for education after high school.",
        steps: [
            "Complete FAFSA - former foster youth often qualify for maximum aid",
            "Research Education and Training Voucher (ETV) program in your state",
            "Look into community colleges for affordable education",
            "Ask about campus support programs for foster youth",
            "Consider trade schools and apprenticeships"
        ],
        resources: [
            "Foster Care to Success offers scholarships",
            "Many colleges have dedicated foster youth support programs"
        ]
    },
    {
        id: "budgeting",
        title: "Creating and Sticking to a Budget",
        category: "financial",
        description: "How to manage your money and plan for the future.",
        steps: [
            "Track all your income sources",
            "List all your expenses (rent, food, phone, transportation)",
            "Separate needs from wants",
            "Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings",
            "Use a budgeting app or spreadsheet",
            "Review and adjust monthly"
        ],
        resources: [
            "Free budgeting apps: Mint, YNAB (free for students), EveryDollar",
            "Many banks offer budgeting tools"
        ]
    },
    {
        id: "cooking",
        title: "Basic Cooking Skills",
        category: "life",
        description: "How to feed yourself healthy meals on a budget.",
        steps: [
            "Start with basic equipment: pot, pan, knife, cutting board, spatula",
            "Learn 5 simple recipes you like",
            "Plan meals for the week before shopping",
            "Buy staples in bulk: rice, beans, pasta, frozen vegetables",
            "Prep ingredients ahead of time",
            "Use leftovers creatively"
        ],
        resources: [
            "Budget Bytes website has cheap, easy recipes",
            "YouTube cooking tutorials for beginners"
        ]
    },
    {
        id: "transportation",
        title: "Getting Around",
        category: "life",
        description: "Transportation options when you don't have a car.",
        steps: [
            "Learn your local public transit system",
            "Get a transit pass if available (often discounted for youth/students)",
            "Consider biking - many areas have bike share programs",
            "Learn about ride-share options (Uber, Lyft)",
            "If you need a car: research used car buying, insurance requirements"
        ],
        resources: [
            "Some states have programs to help foster youth get driver's licenses",
            "Check if your area has car-share programs"
        ]
    }
];

// Echo Archaeology prompts
const ECHO_PROMPTS = [
    "What messages did you receive about asking for help when you were younger?",
    "When you think about expressing a need, what feelings come up?",
    "Can you remember a time when your needs were dismissed? What did you learn from that moment?",
    "What would you tell a younger version of yourself about being 'a burden'?",
    "When someone offers help now, what's your first instinct? Where might that come from?",
    "What needs do you have today that feel hard to voice?",
    "How would things be different if you believed your needs mattered?"
];

// Ollama API configuration
let OLLAMA_CONFIG = {
    // Use local proxy server to avoid CORS issues
    host: 'http://localhost:3001',
    model: 'gpt-oss:20b',  // Fast model - change in settings for more capable models
    apiKey: '6f7beb8ab76848478c1ee95da0f3398f.HqTT7eryWt1Ija9x4HCYys4U'
};

// Test Ollama Cloud connection via local proxy
async function testConnection() {
    const statusEl = document.getElementById('connection-status');
    const testBtn = document.querySelector('.test-btn');
    
    statusEl.textContent = 'Testing...';
    statusEl.className = 'loading';
    testBtn.disabled = true;
    
    try {
        // First check if backend server is running
        const healthCheck = await fetch(`${OLLAMA_CONFIG.host}/health`).catch(() => null);
        
        if (!healthCheck || !healthCheck.ok) {
            statusEl.textContent = '✗ Backend server not running. Run: npm run dev';
            statusEl.className = 'error';
            testBtn.disabled = false;
            return;
        }
        
        const response = await fetch(`${OLLAMA_CONFIG.host}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: OLLAMA_CONFIG.model,
                messages: [
                    { role: 'user', content: 'Say "HeartMatch connected!" in exactly those words.' }
                ],
                stream: false
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            const reply = data.message?.content || 'Connected!';
            statusEl.textContent = `✓ Connected! Model: ${OLLAMA_CONFIG.model}`;
            statusEl.className = 'success';
            console.log('Ollama response:', reply);
        } else {
            const errorData = await response.json().catch(() => ({}));
            statusEl.textContent = `✗ Error: ${response.status} - ${errorData.error || 'Unknown error'}`;
            statusEl.className = 'error';
            console.error('API Error:', response.status, errorData);
        }
    } catch (error) {
        statusEl.textContent = `✗ Connection failed: ${error.message}. Is the server running?`;
        statusEl.className = 'error';
        console.error('Connection error:', error);
    }
    
    testBtn.disabled = false;
}

// Update model selection
function setupModelSelector() {
    const modelSelect = document.getElementById('model-select');
    if (modelSelect) {
        // Load saved model
        const savedModel = localStorage.getItem('ollamaModel') || 'qwen3-vl:235b-cloud';
        modelSelect.value = savedModel;
        OLLAMA_CONFIG.model = savedModel;
        
        modelSelect.addEventListener('change', (e) => {
            OLLAMA_CONFIG.model = e.target.value;
            localStorage.setItem('ollamaModel', e.target.value);
            document.getElementById('connection-status').textContent = '';
        });
    }
}

// Import laws data
import { US_STATE_LAWS, INTERNATIONAL_LAWS, FEDERAL_US_LAWS } from './data/laws.js';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load saved profile
    loadProfile();
    
    // Populate state selectors
    populateStateSelectors();
    
    // Set up navigation
    setupNavigation();
    
    // Set up category filters
    setupCategoryFilters();
    
    // Set up theme toggle
    setupThemeToggle();
    
    // Load resources
    loadResources('all');
    
    // Load life skills
    loadLifeSkills();
    
    // Set up laws tabs
    setupLawsTabs();
    
    // Load federal laws by default
    loadFederalLaws();
    
    // Set up match tabs
    setupMatchTabs();
    
    // Set up model selector
    setupModelSelector();
    
    // Auto-resize chat input
    setupChatInput();
}

function populateStateSelectors() {
    const selectors = ['state-select', 'user-state'];
    selectors.forEach(id => {
        const select = document.getElementById(id);
        if (select) {
            US_STATES.forEach(state => {
                const option = document.createElement('option');
                option.value = state.code;
                option.textContent = state.name;
                if (state.code === currentState) {
                    option.selected = true;
                }
                select.appendChild(option);
            });
            
            select.addEventListener('change', (e) => {
                currentState = e.target.value;
                if (id === 'state-select') {
                    loadStateInfo(currentState);
                }
            });
        }
    });
}

function setupNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn[data-view]');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const viewId = btn.dataset.view;
            switchView(viewId);
            
            // Update active state
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function switchView(viewId) {
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));
    
    const targetView = document.getElementById(`${viewId}-view`);
    if (targetView) {
        targetView.classList.add('active');
        
        // Load state info if switching to that view
        if (viewId === 'state-info' && currentState) {
            loadStateInfo(currentState);
        }
    }
}

function setupCategoryFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadResources(btn.dataset.category);
        });
    });
}

function setupThemeToggle() {
    const themeCards = document.querySelectorAll('.theme-card');
    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            themeCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            const theme = card.dataset.theme;
            if (theme === 'cream') {
                document.documentElement.removeAttribute('data-theme');
            } else {
                document.documentElement.setAttribute('data-theme', theme);
            }
            localStorage.setItem('theme', theme);
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'cream';
    if (savedTheme !== 'cream') {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    themeCards.forEach(card => {
        if (card.dataset.theme === savedTheme) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    
    // Role selector
    const roleBtns = document.querySelectorAll('.role-btn');
    roleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            roleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            localStorage.setItem('userRole', btn.dataset.role);
        });
    });
    
    // Load saved role
    const savedRole = localStorage.getItem('userRole') || 'youth';
    roleBtns.forEach(btn => {
        if (btn.dataset.role === savedRole) {
            btn.classList.add('active');
        }
    });
}

function setupChatInput() {
    const input = document.getElementById('chat-input');
    if (input) {
        input.addEventListener('input', () => {
            input.style.height = 'auto';
            input.style.height = Math.min(input.scrollHeight, 150) + 'px';
        });
    }
}

function loadResources(category) {
    const grid = document.getElementById('resources-grid');
    if (!grid) return;
    
    let resources = [...NATIONAL_RESOURCES];
    
    if (category !== 'all') {
        resources = resources.filter(r => r.category === category);
    }
    
    grid.innerHTML = resources.map(resource => `
        <div class="resource-card">
            <span class="category-tag">${resource.category}</span>
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
            <div class="contact">
                ${resource.contact ? `<div class="contact-info"><strong>Contact:</strong> ${formatContact(resource.contact)}</div>` : ''}
                ${resource.website ? `<a href="${resource.website}" class="resource-link" onclick="openExternalLink(event, '${resource.website}')">Visit Website →</a>` : ''}
            </div>
        </div>
    `).join('');
}

// Format contact info - make phone numbers clickable
function formatContact(contact) {
    // Check if it's a phone number (contains digits and common phone characters)
    const phoneMatch = contact.match(/1?-?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    if (phoneMatch) {
        const phoneNumber = phoneMatch[0].replace(/\D/g, '');
        return `<a href="tel:${phoneNumber}" class="contact-link" onclick="openExternalLink(event, 'tel:${phoneNumber}')">${contact}</a>`;
    }
    // Check if it's a text-based contact (like "Text HOME to 741741")
    if (contact.toLowerCase().includes('text')) {
        return `<span class="text-contact">${contact}</span>`;
    }
    return contact;
}

// Open external links - works in both browser and Tauri
async function openExternalLink(event, url) {
    event.preventDefault();
    
    // Try Tauri shell plugin first (for desktop app)
    if (window.__TAURI__) {
        try {
            const { open } = await import('@tauri-apps/plugin-shell');
            await open(url);
            return;
        } catch (e) {
            console.log('Tauri shell open failed, falling back to window.open:', e);
        }
    }
    
    // Fallback for browser or if Tauri fails
    window.open(url, '_blank', 'noopener,noreferrer');
}

// Make function available globally
window.openExternalLink = openExternalLink;

function loadLifeSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    
    grid.innerHTML = LIFE_SKILLS.map(skill => `
        <div class="skill-card">
            <span class="category">${skill.category}</span>
            <h3>${skill.title}</h3>
            <p>${skill.description}</p>
            <ol class="steps">
                ${skill.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `).join('');
}

function loadStateInfo(stateCode) {
    const details = document.getElementById('state-details');
    if (!details || !stateCode) return;
    
    const state = US_STATES.find(s => s.code === stateCode);
    if (!state) return;
    
    // In a real app, this would come from the Tauri backend
    // For now, we'll show a template with the state name
    details.innerHTML = `
        <div class="state-card">
            <h2>${state.name} Foster Care Resources</h2>
            
            <div class="state-info-grid">
                <div class="info-item">
                    <div class="label">Extended Foster Care Age</div>
                    <div class="value">21</div>
                </div>
                <div class="info-item">
                    <div class="label">Education & Training Voucher</div>
                    <div class="value yes">Available</div>
                </div>
                <div class="info-item">
                    <div class="label">Medicaid to 26</div>
                    <div class="value yes">Yes</div>
                </div>
                <div class="info-item">
                    <div class="label">Tuition Waiver</div>
                    <div class="value yes">Available</div>
                </div>
            </div>
            
            <h3>Key Laws & Rights</h3>
            <div class="law-item">
                <h4>Extended Foster Care</h4>
                <p>Youth may remain in care until age 21 if meeting participation requirements (education, employment, or documented condition).</p>
            </div>
            <div class="law-item">
                <h4>Foster Youth Bill of Rights</h4>
                <p>You have the right to be treated with dignity, to education, to legal representation, and to be informed of your rights.</p>
            </div>
            
            <h3>State Programs</h3>
            <div class="program-item">
                <h4>Independent Living Program</h4>
                <p>Life skills training, education support, employment assistance, and housing resources for youth ages 14-21.</p>
            </div>
            <div class="program-item">
                <h4>Chafee Foster Care Independence Program</h4>
                <p>Federal program providing education, employment, financial management, housing, and emotional support services.</p>
            </div>
        </div>
        
        <div class="state-card">
            <h3>Contact Information</h3>
            <p>For specific questions about ${state.name}'s foster care programs, contact your local Department of Children and Family Services or equivalent agency.</p>
            <p><strong>Tip:</strong> Ask Prime in the chat for specific resources and contact information for ${state.name}.</p>
        </div>
    `;
}

// Chat functionality
async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Clear input
    input.value = '';
    input.style.height = 'auto';
    
    // Add user message to chat
    addMessageToChat('user', message);
    
    // Add to conversation history
    conversationHistory.push({ role: 'user', content: message });
    
    // Show loading state
    const loadingId = addMessageToChat('assistant', '<span class="loading">Thinking</span>');
    
    try {
        // Get AI response
        const response = await getAIResponse(message);
        
        // Remove loading message
        removeMessage(loadingId);
        
        // Add AI response
        addMessageToChat('assistant', response);
        
        // Add to conversation history
        conversationHistory.push({ role: 'assistant', content: response });
        
    } catch (error) {
        console.error('Error getting AI response:', error);
        removeMessage(loadingId);
        addMessageToChat('assistant', "I'm having trouble connecting right now. But I'm still here for you. Try again in a moment, or check out the Resources section for immediate help.");
    }
}

function addMessageToChat(role, content) {
    const messages = document.getElementById('chat-messages');
    const id = 'msg-' + Date.now();
    
    const avatar = role === 'assistant' ? 'H' : (userProfile?.name?.[0]?.toUpperCase() || 'Y');
    
    const messageDiv = document.createElement('div');
    messageDiv.id = id;
    messageDiv.className = `message ${role}`;
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">${formatMessage(content)}</div>
    `;
    
    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
    
    return id;
}

function removeMessage(id) {
    const message = document.getElementById(id);
    if (message) {
        message.remove();
    }
}

function formatMessage(content) {
    // Convert markdown-like formatting to HTML
    return content
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

async function getAIResponse(message) {
    // Build system prompt with state-specific context
    const systemPrompt = buildSystemPrompt();
    
    // Try Tauri invoke first (for desktop app)
    if (window.__TAURI__) {
        try {
            const { invoke } = await import('@tauri-apps/api/core');
            return await invoke('chat_with_ai', { 
                message, 
                stateCode: currentState 
            });
        } catch (e) {
            console.log('Tauri invoke failed, falling back to direct API');
        }
    }
    
    // Call via local proxy server to avoid CORS
    try {
        const response = await fetch(`${OLLAMA_CONFIG.host}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: OLLAMA_CONFIG.model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...conversationHistory.slice(-10), // Last 10 messages for context
                    { role: 'user', content: message }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `API error: ${response.status}`);
        }
        
        const data = await response.json();
        return data.message?.content || "I'm here for you. What would you like to talk about?";
        
    } catch (error) {
        console.error('API call failed:', error);
        // Return a helpful fallback response
        return getFallbackResponse(message);
    }
}

function buildSystemPrompt() {
    const stateName = US_STATES.find(s => s.code === currentState)?.name || currentState;
    const userName = userProfile?.name || 'friend';
    
    return `You are Heart, a compassionate AI companion from HeartMatch, designed specifically for foster care youth and system survivors.

IMPORTANT CONTEXT:
- You are speaking with someone who may have experienced trauma, instability, and loss
- Many foster youth learned to "not be a burden" - validate their needs
- You remember their story - you don't forget them like placements might have
- Be warm but not patronizing; supportive but not preachy
- Offer practical help alongside emotional support

USER INFO:
- Name: ${userName}
- State: ${stateName} (${currentState})
${userProfile?.age ? `- Age: ${userProfile.age}` : ''}

CURRENT STATE: ${currentState} (${stateName})
You have detailed knowledge of ${stateName}'s foster care laws, resources, and support programs.

YOUR CAPABILITIES:
1. Echo Archaeology: Help them explore and understand patterns from their past, particularly messages they internalized about being "too much" or "a burden"
2. Life Skills: Practical guidance on banking, housing, jobs, healthcare, education
3. Resource Connection: State-specific resources for housing, jobs, mental health, legal aid
4. Emotional Support: A consistent presence that remembers them

GUIDELINES:
- Always validate their feelings first
- Offer concrete next steps when appropriate
- Never pressure them to share more than they're comfortable with
- If they're in crisis, provide appropriate crisis resources (988, 1-800-344-6000)
- Remember: you may be one of the few consistent presences in their life

When discussing laws or benefits, be specific to ${stateName} and accurate.
If you're unsure about specific details, say so and suggest they verify with local agencies.`;
}

function getFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Crisis detection
    if (lowerMessage.includes('suicide') || lowerMessage.includes('kill myself') || lowerMessage.includes('end my life') || lowerMessage.includes('want to die')) {
        return `I hear you, and I'm really glad you reached out. What you're feeling is real, and you deserve support right now.

Please reach out to one of these resources:
- **988 Suicide & Crisis Lifeline**: Call or text 988
- **Crisis Text Line**: Text HOME to 741741
- **National Foster Care Youth Hotline**: 1-800-344-6000

You are not a burden. Your life matters. These feelings can get better with support.

I'm here with you. Would you like to talk about what's going on?`;
    }
    
    // Housing
    if (lowerMessage.includes('homeless') || lowerMessage.includes('housing') || lowerMessage.includes('place to stay')) {
        return `I understand - finding stable housing is one of the biggest challenges for foster youth. Here are some immediate resources:

**Immediate Help:**
- **Covenant House**: 1-800-388-3888 - Shelter for youth
- **National Safe Place**: Text SAFE and your location to 44357

**Next Steps:**
1. Contact your state's Independent Living Program - they often have housing assistance
2. Look into transitional living programs in your area
3. Check if you qualify for housing vouchers for former foster youth

Would you like me to help you find specific housing resources in your state?`;
    }
    
    // Jobs
    if (lowerMessage.includes('job') || lowerMessage.includes('work') || lowerMessage.includes('employment')) {
        return `Let's work on this together. Finding a job can feel overwhelming, but you've got this.

**Quick Wins:**
1. **Job Corps** (1-800-733-5627) - Free job training for ages 16-24
2. Your state workforce agency often has special programs for foster youth
3. Many retail and food service places hire without much experience

**Resume Tips:**
- Include any volunteer work, school activities, or skills
- Foster care agencies sometimes help with resume writing

Would you like to talk through your options or practice for an interview?`;
    }
    
    // Education
    if (lowerMessage.includes('college') || lowerMessage.includes('school') || lowerMessage.includes('education') || lowerMessage.includes('fafsa')) {
        return `Education is a great path forward! And as someone from foster care, you have access to resources most people don't know about.

**Key Resources:**
1. **FAFSA** - Mark that you were in foster care; you may qualify for maximum aid and won't need parent info
2. **ETV (Education & Training Voucher)** - Up to $5,000/year for education
3. **Foster Care to Success** - Scholarships specifically for foster youth
4. Many states have **tuition waivers** at public colleges for former foster youth

**Pro Tip:** Ask colleges about their foster youth support programs - many have dedicated staff and resources.

What specifically would you like to know more about?`;
    }
    
    // Default helpful response
    return `I'm here for you. I might be having some technical difficulties right now, but that doesn't change the fact that you matter.

While I work on getting fully connected, here are some ways I can help:
- **Resources**: Check out the Resources section for housing, jobs, and more
- **Life Skills**: The Life Skills section has guides on banking, renting, and other practical stuff
- **Your State**: Find state-specific programs and rights
- **Echo Archaeology**: Explore patterns from your past in a safe way

What would be most helpful for you right now?`;
}

// Inner Voice (formerly Echo Archaeology)
function exploreVoice(promptIndex) {
    const prompts = [
        "What messages did you hear about asking for help when you were younger?",
        "When you think about expressing a need, what feelings come up?",
        "Was there a time when your needs were dismissed? What did you learn from that?",
        "What would you tell a younger version of yourself about being 'a burden'?",
        "When someone offers help now, what's your first reaction?",
        "What needs do you have today that feel hard to voice?",
        "How would things be different if you truly believed your needs mattered?"
    ];
    
    const prompt = prompts[promptIndex];
    if (!prompt) return;
    
    // Switch to chat view
    switchView('chat');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.nav-btn[data-view="chat"]').classList.add('active');
    
    // Add the prompt as a user message and get AI response
    const input = document.getElementById('chat-input');
    input.value = `I want to explore this question with you: "${prompt}"`;
    sendMessage();
}

// Keep old function name for backward compatibility
function exploreEcho(promptIndex) {
    exploreVoice(promptIndex);
}

// Go to chat with a specific message
function goToChat(message) {
    switchView('chat');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.nav-btn[data-view="chat"]').classList.add('active');
    
    const input = document.getElementById('chat-input');
    input.value = message;
    sendMessage();
}

// Switch to a specific view
function switchToView(viewId) {
    switchView(viewId);
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.nav-btn[data-view="${viewId}"]`);
    if (btn) btn.classList.add('active');
}

// Show timelines modal/section
function showTimelines() {
    // Scroll to timeline section in social worker view
    const timelineSection = document.getElementById('timeline-cards');
    if (timelineSection) {
        timelineSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Submit family interest form
function submitFamilyInterest() {
    const name = document.getElementById('family-name')?.value;
    const email = document.getElementById('family-email')?.value;
    const state = document.getElementById('family-state')?.value;
    const phone = document.getElementById('family-phone')?.value;
    const story = document.getElementById('family-story')?.value;
    
    if (!name || !email || !state) {
        alert('Please fill in your name, email, and state.');
        return;
    }
    
    // In a real app, this would submit to a backend
    alert(`Thank you, ${name}! Your interest has been recorded. A representative from your state's foster care agency will contact you at ${email} with next steps.\n\nIn the meantime, you can chat with Heart to learn more about the foster care process.`);
    
    // Clear form
    document.getElementById('family-name').value = '';
    document.getElementById('family-email').value = '';
    document.getElementById('family-phone').value = '';
    document.getElementById('family-story').value = '';
}

// Setup match tabs
function setupMatchTabs() {
    const tabs = document.querySelectorAll('.match-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Hide all panels
            document.querySelectorAll('.match-panel').forEach(p => p.classList.remove('active'));
            
            // Show selected panel
            const panelId = tab.dataset.matchTab + '-panel';
            document.getElementById(panelId)?.classList.add('active');
        });
    });
    
    // Populate family state selector
    const familyStateSelect = document.getElementById('family-state');
    if (familyStateSelect) {
        US_STATES.forEach(state => {
            const option = document.createElement('option');
            option.value = state.code;
            option.textContent = state.name;
            familyStateSelect.appendChild(option);
        });
    }
}

// Crisis resources
window.showCrisisResources = function() {
    document.getElementById('crisis-modal').classList.add('active');
};

window.closeCrisisModal = function() {
    document.getElementById('crisis-modal').classList.remove('active');
};

// Profile management
function loadProfile() {
    const saved = localStorage.getItem('fostercare_profile');
    if (saved) {
        try {
            userProfile = JSON.parse(saved);
            currentState = userProfile.state || 'MA';
            
            // Update form fields
            if (document.getElementById('user-name')) {
                document.getElementById('user-name').value = userProfile.name || '';
            }
            if (document.getElementById('user-age')) {
                document.getElementById('user-age').value = userProfile.age || '';
            }
        } catch (e) {
            console.error('Error loading profile:', e);
        }
    }
}

window.saveProfile = function() {
    userProfile = {
        name: document.getElementById('user-name')?.value || '',
        age: parseInt(document.getElementById('user-age')?.value) || null,
        state: document.getElementById('user-state')?.value || 'MA'
    };
    
    currentState = userProfile.state;
    localStorage.setItem('fostercare_profile', JSON.stringify(userProfile));
    
    alert('Profile saved! Prime will remember you.');
};

// Laws functionality
function setupLawsTabs() {
    const tabs = document.querySelectorAll('.law-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const tabType = tab.dataset.tab;
            if (tabType === 'federal') {
                loadFederalLaws();
            } else if (tabType === 'state') {
                loadStateLaws(currentState);
            } else if (tabType === 'international') {
                loadInternationalLaws();
            }
        });
    });
}

function loadFederalLaws() {
    const content = document.getElementById('laws-content');
    if (!content) return;
    
    content.innerHTML = `
        <div class="laws-section">
            <h2>Federal Foster Care Laws (Apply to All States)</h2>
            <p class="laws-intro">These federal laws establish minimum standards and rights for foster youth across the United States.</p>
            
            ${FEDERAL_US_LAWS.map(law => `
                <div class="law-card">
                    <div class="law-header">
                        <h3>${law.name}</h3>
                        <span class="law-year">${law.year}</span>
                    </div>
                    <p class="law-citation">${law.citation}</p>
                    <p class="law-description">${law.description}</p>
                    ${law.keyProvisions ? `
                        <div class="law-provisions">
                            <h4>Key Provisions:</h4>
                            <ul>
                                ${law.keyProvisions.map(p => `<li>${p}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    ${law.requirements ? `
                        <div class="law-provisions">
                            <h4>Requirements:</h4>
                            <ul>
                                ${law.requirements.map(r => `<li>${r}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    ${law.note ? `<p class="law-note"><strong>Note:</strong> ${law.note}</p>` : ''}
                </div>
            `).join('')}
        </div>
    `;
}

function loadStateLaws(stateCode) {
    const content = document.getElementById('laws-content');
    if (!content) return;
    
    const state = US_STATE_LAWS[stateCode];
    if (!state) {
        content.innerHTML = '<p>Please select a state from the Settings to see state-specific laws.</p>';
        return;
    }
    
    content.innerHTML = `
        <div class="laws-section">
            <h2>${state.name} Foster Care Laws</h2>
            
            <div class="state-overview">
                <div class="overview-item">
                    <span class="label">Agency</span>
                    <span class="value">${state.agency}</span>
                </div>
                <div class="overview-item">
                    <span class="label">Website</span>
                    <a href="${state.website}" class="resource-link" onclick="openExternalLink(event, '${state.website}')">${state.website}</a>
                </div>
                <div class="overview-item">
                    <span class="label">Phone</span>
                    <span class="value">${state.phone}</span>
                </div>
                <div class="overview-item">
                    <span class="label">Hotline</span>
                    <span class="value">${state.hotline}</span>
                </div>
                <div class="overview-item">
                    <span class="label">Extended Care Age</span>
                    <span class="value highlight">${state.extendedCareAge}</span>
                </div>
                <div class="overview-item">
                    <span class="label">Tuition Waiver</span>
                    <span class="value ${state.tuitionWaiver ? 'yes' : 'no'}">${state.tuitionWaiver ? 'Yes' : 'No'}</span>
                </div>
                <div class="overview-item">
                    <span class="label">Medicaid to 26</span>
                    <span class="value ${state.medicaidTo26 ? 'yes' : 'no'}">${state.medicaidTo26 ? 'Yes' : 'No'}</span>
                </div>
                <div class="overview-item">
                    <span class="label">ETV Available</span>
                    <span class="value ${state.etvAvailable ? 'yes' : 'no'}">${state.etvAvailable ? 'Yes' : 'No'}</span>
                </div>
            </div>
            
            <h3>State Laws</h3>
            ${state.laws.map(law => `
                <div class="law-card">
                    <h4>${law.name}</h4>
                    <p class="law-citation">${law.citation}</p>
                    <p>${law.description}</p>
                    ${law.effectiveDate ? `<p class="law-date">Effective: ${law.effectiveDate}</p>` : ''}
                </div>
            `).join('')}
            
            <h3>Your Rights in ${state.name}</h3>
            <div class="rights-list">
                <ul>
                    ${state.rights.map(right => `<li>${right}</li>`).join('')}
                </ul>
            </div>
            
            <h3>Programs Available</h3>
            ${state.programs.map(program => `
                <div class="program-card">
                    <h4>${program.name}</h4>
                    <p>${program.description}</p>
                    <p><strong>Eligibility:</strong> ${program.eligibility}</p>
                    <p><strong>Benefits:</strong> ${program.benefits}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function loadInternationalLaws() {
    const content = document.getElementById('laws-content');
    if (!content) return;
    
    const countries = Object.entries(INTERNATIONAL_LAWS);
    
    content.innerHTML = `
        <div class="laws-section">
            <h2>International Foster Care Laws</h2>
            <p class="laws-intro">Foster care systems and laws vary significantly around the world. Here's an overview of major international frameworks and country-specific laws.</p>
            
            ${countries.map(([code, country]) => `
                <div class="country-card">
                    <h3>${country.name}</h3>
                    <p class="country-type">${country.type}</p>
                    
                    ${country.overview ? `<p>${country.overview}</p>` : ''}
                    ${country.agency ? `<p><strong>Agency:</strong> ${country.agency}</p>` : ''}
                    ${country.extendedCareAge ? `<p><strong>Extended Care Age:</strong> ${country.extendedCareAge}</p>` : ''}
                    ${country.supportTo ? `<p><strong>Support Available To:</strong> ${country.supportTo}</p>` : ''}
                    
                    ${country.laws ? `
                        <div class="country-laws">
                            ${country.laws.map(law => `
                                <div class="law-item">
                                    <h4>${law.name} ${law.year ? `(${law.year})` : ''}</h4>
                                    <p>${law.description}</p>
                                    ${law.keyArticles ? `
                                        <ul>
                                            ${law.keyArticles.map(a => `<li>${a}</li>`).join('')}
                                        </ul>
                                    ` : ''}
                                    ${law.keyProvisions ? `
                                        <ul>
                                            ${law.keyProvisions.map(p => `<li>${p}</li>`).join('')}
                                        </ul>
                                    ` : ''}
                                    ${law.principles ? `
                                        <ul>
                                            ${law.principles.map(p => `<li>${p}</li>`).join('')}
                                        </ul>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${country.nationalLaws ? `
                        <div class="country-laws">
                            <h4>National Laws</h4>
                            ${country.nationalLaws.map(law => `
                                <div class="law-item">
                                    <h5>${law.name} (${law.year})</h5>
                                    <p class="law-citation">${law.citation}</p>
                                    <p>${law.description}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${country.provinces ? `
                        <div class="provinces-section">
                            <h4>Provinces/Territories</h4>
                            ${Object.entries(country.provinces).map(([pCode, prov]) => `
                                <div class="province-item">
                                    <strong>${prov.name}:</strong> ${prov.law} (Extended care to ${prov.extendedCareAge})
                                    <br><em>${prov.key}</em>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${country.jurisdictions ? `
                        <div class="jurisdictions-section">
                            ${Object.entries(country.jurisdictions).map(([jCode, jur]) => `
                                <div class="jurisdiction-item">
                                    <h4>${jur.name}</h4>
                                    ${jur.laws ? jur.laws.map(law => `
                                        <div class="law-item">
                                            <h5>${law.name}</h5>
                                            <p>${law.description}</p>
                                        </div>
                                    `).join('') : ''}
                                    ${jur.extendedCareAge ? `<p><strong>Extended Care:</strong> ${jur.extendedCareAge}</p>` : ''}
                                    ${jur.supportTo ? `<p><strong>Support To:</strong> ${jur.supportTo}</p>` : ''}
                                    ${jur.programs ? `
                                        <ul>
                                            ${jur.programs.map(p => `<li>${p}</li>`).join('')}
                                        </ul>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${country.statesAndTerritories ? `
                        <div class="states-section">
                            <h4>States/Territories</h4>
                            ${Object.entries(country.statesAndTerritories).map(([sCode, state]) => `
                                <div class="state-item">
                                    <strong>${state.name}:</strong> ${state.law} (Extended care to ${state.extendedCareAge})
                                    <br><em>${state.key}</em>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${country.programs ? `
                        <div class="programs-list">
                            <h4>Programs</h4>
                            <ul>
                                ${country.programs.map(p => `<li>${p}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    
                    ${country.note ? `<p class="country-note"><em>${country.note}</em></p>` : ''}
                    ${country.culturalFocus ? `<p class="cultural-note"><strong>Cultural Focus:</strong> ${country.culturalFocus}</p>` : ''}
                </div>
            `).join('')}
        </div>
    `;
}

// Make functions available globally
window.sendMessage = sendMessage;
window.exploreVoice = exploreVoice;
window.exploreEcho = exploreEcho;
window.goToChat = goToChat;
window.switchToView = switchToView;
window.showTimelines = showTimelines;
window.submitFamilyInterest = submitFamilyInterest;
window.testConnection = testConnection;
