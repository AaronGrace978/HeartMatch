// HeartMatch - Main JavaScript
// AI Companion for Foster Care Youth

// ═══════════════════════════════════════════════
// SPLASH SCREEN & PARTICLES
// ═══════════════════════════════════════════════

(function initSplash() {
    const canvas = document.getElementById('splash-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class P {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.35 + 0.05;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(224,122,95,${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 60; i++) particles.push(new P());

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(224,122,95,${0.04 * (1 - dist / 110)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        animId = requestAnimationFrame(animate);
    }
    animate();

    // Splash enter button
    const enterBtn = document.getElementById('splash-enter');
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('app');

    if (enterBtn && splash && app) {
        enterBtn.addEventListener('click', () => {
            splash.classList.add('fade-out');
            app.classList.remove('app-hidden');
            app.classList.add('app-visible');
            setTimeout(() => {
                splash.style.display = 'none';
                cancelAnimationFrame(animId);
            }, 700);
        });
    }
})();

// ═══════════════════════════════════════════════
// APP STATE
// ═══════════════════════════════════════════════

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

// ═══════════════════════════════════════════════
// AI PROVIDER CONFIGURATION (Ollama / OpenAI / Anthropic)
// ═══════════════════════════════════════════════
let AI_CONFIG = {
    provider: localStorage.getItem('aiProvider') || 'ollama',   // 'ollama' | 'openai' | 'anthropic'
    proxyHost: 'http://localhost:3001',                          // local backend proxy
    // Ollama
    ollamaModel: localStorage.getItem('ollamaModel') || 'gpt-oss:20b',
    ollamaApiKey: localStorage.getItem('ollamaApiKey') || '',
    // OpenAI
    openaiModel: localStorage.getItem('openaiModel') || 'gpt-5.2',
    openaiApiKey: localStorage.getItem('openaiApiKey') || '',
    // Anthropic
    anthropicModel: localStorage.getItem('anthropicModel') || 'claude-opus-4-6-20260205',
    anthropicApiKey: localStorage.getItem('anthropicApiKey') || '',
};

// Back-compat alias so existing code referencing OLLAMA_CONFIG keeps working
const OLLAMA_CONFIG = {
    get host() { return AI_CONFIG.proxyHost; },
    get model() { return AI_CONFIG.ollamaModel; }
};

// ═══════════════════════════════════════════════
// STATE ADOPTION RESOURCES (all 50 states)
// ═══════════════════════════════════════════════
const STATE_ADOPTION_DATA = {
    AL: { agency:"Alabama Dept of Human Resources", phone:"1-866-472-2777", website:"https://dhr.alabama.gov/child-welfare/adoption/", process:"Orientation → TIPS-MAPP training (30 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Up to $2,000 state credit + federal credit", waitingChildren:"https://www.heartgalleryalabama.com", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses up to $2,000" },
    AK: { agency:"Alaska Office of Children's Services", phone:"1-907-465-3191", website:"https://health.alaska.gov/ocs/Pages/adoptions/default.aspx", process:"Orientation → 30-hr PATH training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    AZ: { agency:"Arizona Dept of Child Safety", phone:"1-877-543-7633", website:"https://dcs.az.gov/resources/adoption", process:"Orientation → PS-MAPP training → Home study → Match → Placement → Finalization (6 months)", taxCredit:"$3,000 state credit + federal", waitingChildren:"https://www.azheartgallery.com", subsidies:"Monthly subsidy, Medicaid, special needs services" },
    AR: { agency:"Arkansas DCFS", phone:"1-888-736-2820", website:"https://humanservices.arkansas.gov/divisions/children-family-services/", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.projectzero.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    CA: { agency:"California Dept of Social Services", phone:"1-800-543-7487", website:"https://www.cdss.ca.gov/inforesources/adoptions", process:"Orientation → Pre-approval training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit; no state income tax credit", waitingChildren:"https://www.caladopt.org/photolisting", subsidies:"AAP subsidy, Medi-Cal, mental health services, Kin-GAP" },
    CO: { agency:"Colorado Dept of Human Services", phone:"1-844-264-5437", website:"https://cdhs.colorado.gov/our-services/child-and-family-services/adoption", process:"Orientation → CORE training (27 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.coheartgallery.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    CT: { agency:"Connecticut DCF", phone:"1-888-543-2378", website:"https://portal.ct.gov/dcf/Foster-Care-and-Adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, HUSKY Medicaid, therapeutic services" },
    DE: { agency:"Delaware Division of Family Services", phone:"1-302-633-2655", website:"https://kids.delaware.gov/family-services/adoption/", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    FL: { agency:"Florida Dept of Children & Families", phone:"1-866-762-2237", website:"https://www.adoptflorida.org", process:"Orientation → MAPP training (21 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only; maintenance subsidy tax-free", waitingChildren:"https://www.adoptflorida.org/photolisting", subsidies:"Maintenance subsidy, Medicaid, college tuition waiver, non-recurring expenses" },
    GA: { agency:"Georgia DFCS", phone:"1-877-210-5437", website:"https://dfcs.georgia.gov/services/adoption", process:"Orientation → IMPACT training → Home study → Match → Placement → Finalization", taxCredit:"$2,000 state credit + federal", waitingChildren:"https://www.adoptgeorgia.com", subsidies:"Adoption assistance, Medicaid, non-recurring expenses" },
    HI: { agency:"Hawaii DHS Child Welfare", phone:"1-808-586-5698", website:"https://humanservices.hawaii.gov/ssd/home/child-welfare-services/", process:"Orientation → 25-hr training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    ID: { agency:"Idaho IDHW Child Welfare", phone:"1-800-926-2588", website:"https://healthandwelfare.idaho.gov/services-programs/children-families/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    IL: { agency:"Illinois DCFS", phone:"1-800-572-2390", website:"https://www.adoptillinois.org", process:"Orientation → PRIDE training (27 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptillinois.org/photolisting", subsidies:"Adoption subsidy, Medicaid, special services, college scholarship" },
    IN: { agency:"Indiana DCS", phone:"1-888-631-9510", website:"https://www.in.gov/dcs/adoption/", process:"Orientation → Pre-service training → Home study → Match → Placement → Finalization", taxCredit:"$1,500 state credit + federal", waitingChildren:"https://www.indianaadoptionprogram.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    IA: { agency:"Iowa DHS", phone:"1-800-243-0756", website:"https://dhs.iowa.gov/child-welfare/adoption", process:"Orientation → PS-MAPP training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.iowasai.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    KS: { agency:"Kansas DCF", phone:"1-800-432-2075", website:"https://www.dcf.ks.gov/services/PPS/Pages/Adoption.aspx", process:"Orientation → TIPS-MAPP training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptKSkids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    KY: { agency:"Kentucky CHFS", phone:"1-800-232-5437", website:"https://chfs.ky.gov/agencies/dcbs/dpp/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    LA: { agency:"Louisiana DCFS", phone:"1-888-524-3578", website:"https://www.dcfs.louisiana.gov/page/adoption", process:"Orientation → MAPP training → Home study → Match → Placement → Finalization", taxCredit:"$2,500 state credit + federal", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    ME: { agency:"Maine DHHS OCFS", phone:"1-877-505-0545", website:"https://www.maine.gov/dhhs/ocfs/adoption.shtml", process:"Orientation → CHRAFT training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, MaineCare, non-recurring expenses" },
    MD: { agency:"Maryland DSS", phone:"1-800-332-6347", website:"https://dhs.maryland.gov/foster-care/adoption/", process:"Orientation → PRIDE training (24 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, tuition waiver" },
    MA: { agency:"Massachusetts DCF", phone:"1-617-748-2000", website:"https://www.mass.gov/orgs/department-of-children-and-families", process:"Orientation → MAPP training (30 hrs) → Home study → Match → Placement → Finalization (12 months typical)", taxCredit:"Federal credit only", waitingChildren:"https://www.mareinc.org/waiting-child-profiles", subsidies:"Adoption subsidy, MassHealth, non-recurring expenses up to $2,000, tuition waiver" },
    MI: { agency:"Michigan DHHS", phone:"1-800-589-6766", website:"https://www.michigan.gov/mdhhs/doing-business/providers/child-welfare/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"$1,200 per child state credit + federal", waitingChildren:"https://www.mare.org", subsidies:"Adoption subsidy, Medicaid, Fostering Futures Scholarship" },
    MN: { agency:"Minnesota DHS", phone:"1-612-746-5437", website:"https://mn.gov/dhs/people-we-serve/children-and-families/services/adoption/", process:"Orientation → Training → Home study → Match → Placement → Finalization", taxCredit:"$5,000 state credit + federal (special needs)", waitingChildren:"https://www.mnadopt.org", subsidies:"Adoption subsidy, Medical Assistance, non-recurring expenses" },
    MS: { agency:"Mississippi DCPS", phone:"1-800-821-9157", website:"https://www.mdcps.ms.gov/adoption/", process:"Orientation → TIPS-MAPP training → Home study → Match → Placement → Finalization", taxCredit:"$2,500 state credit + federal", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    MO: { agency:"Missouri DSS Children's Division", phone:"1-800-554-2222", website:"https://dss.mo.gov/cd/adoption/", process:"Orientation → STARS training → Home study → Match → Placement → Finalization", taxCredit:"$10,000 state credit + federal", waitingChildren:"https://www.adoptex.org/photolisting", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, tuition waiver" },
    MT: { agency:"Montana DPHHS CFSD", phone:"1-866-820-5437", website:"https://dphhs.mt.gov/cfsd/adoption", process:"Orientation → TIPS-MAPP training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    NE: { agency:"Nebraska DHHS CFS", phone:"1-800-742-7420", website:"https://dhhs.ne.gov/Pages/Adoption.aspx", process:"Orientation → TIPS-MAPP training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    NV: { agency:"Nevada DCFS", phone:"1-775-684-4400", website:"https://dcfs.nv.gov/Programs/CWS/Adoption/", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    NH: { agency:"New Hampshire DCYF", phone:"1-800-894-5533", website:"https://www.dhhs.nh.gov/dcyf/adoption/index.htm", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    NJ: { agency:"New Jersey DCF", phone:"1-800-222-0047", website:"https://www.njadopt.org", process:"Orientation → PRIDE training (27 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.njadopt.org", subsidies:"Adoption subsidy, NJ FamilyCare, non-recurring expenses, tuition waiver" },
    NM: { agency:"New Mexico CYFD", phone:"1-800-432-2075", website:"https://cyfd.org/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.heartgallerynm.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    NY: { agency:"New York OCFS", phone:"1-800-345-5437", website:"https://ocfs.ny.gov/adopt/", process:"Orientation → MAPP training (30 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Up to $10,000 state credit + federal", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, college support" },
    NC: { agency:"North Carolina DSS", phone:"1-877-625-4371", website:"https://www.ncdhhs.gov/divisions/social-services/child-welfare-services/adoption-services", process:"Orientation → MAPP-GPS training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, NC Reach scholarship" },
    ND: { agency:"North Dakota DHHS CFS", phone:"1-800-472-2622", website:"https://www.nd.gov/dhs/services/childfamily/adoption/", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    OH: { agency:"Ohio DJFS", phone:"1-800-755-4769", website:"https://jfs.ohio.gov/adoption", process:"Orientation → Pre-service training (36 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptohio.org/photolisting", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, Ohio Reach" },
    OK: { agency:"Oklahoma DHS", phone:"1-800-376-9729", website:"https://oklahoma.gov/okdhs/services/adoption.html", process:"Orientation → Training → Home study → Match → Placement → Finalization", taxCredit:"$2,000 state credit + federal", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, SoonerCare, non-recurring expenses" },
    OR: { agency:"Oregon DHS Child Welfare", phone:"1-800-331-0503", website:"https://www.oregon.gov/odhs/adoption/Pages/default.aspx", process:"Orientation → Foundation training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Oregon Health Plan, non-recurring expenses" },
    PA: { agency:"Pennsylvania DHS OCYF", phone:"1-800-585-7926", website:"https://www.adoptpakids.org", process:"Orientation → SWAN pre-service → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptpakids.org/photolisting", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    RI: { agency:"Rhode Island DCYF", phone:"1-401-528-3799", website:"https://dcyf.ri.gov/child-welfare/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, RIte Care, non-recurring expenses" },
    SC: { agency:"South Carolina DSS", phone:"1-888-227-3487", website:"https://dss.sc.gov/adoption/", process:"Orientation → MAPP training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.scheartgallery.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    SD: { agency:"South Dakota DSS CPS", phone:"1-605-773-3227", website:"https://dss.sd.gov/childprotection/adoption/", process:"Orientation → Training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    TN: { agency:"Tennessee DCS", phone:"1-877-237-0004", website:"https://www.tn.gov/dcs/program-areas/adoption.html", process:"Orientation → PATH training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, TennCare, non-recurring expenses" },
    TX: { agency:"Texas DFPS", phone:"1-800-233-3405", website:"https://www.dfps.texas.gov/Adoption_and_Foster_Care/", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only; tuition waiver", waitingChildren:"https://www.adoptchildren.org/photolisting", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, free college tuition" },
    UT: { agency:"Utah DCFS", phone:"1-801-538-4100", website:"https://dcfs.utah.gov/services/adoption/", process:"Orientation → Training → Home study → Match → Placement → Finalization", taxCredit:"$1,000 state credit + federal", waitingChildren:"https://www.utahadopt.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    VT: { agency:"Vermont DCF", phone:"1-800-786-5437", website:"https://dcf.vermont.gov/fsd/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Vermont Health Connect, non-recurring expenses" },
    VA: { agency:"Virginia DSS", phone:"1-800-362-3678", website:"https://www.dss.virginia.gov/family/ap/index.cgi", process:"Orientation → PRIDE training (27 hrs) → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses, Great Expectations" },
    WA: { agency:"Washington DCYF", phone:"1-888-543-7414", website:"https://www.dcyf.wa.gov/services/adoption", process:"Orientation → Caregiver Core training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Apple Health, Passport to College, non-recurring expenses" },
    WV: { agency:"West Virginia DHHR BCF", phone:"1-800-642-8589", website:"https://dhhr.wv.gov/bcf/adoption/Pages/default.aspx", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    WI: { agency:"Wisconsin DCF", phone:"1-608-266-3595", website:"https://dcf.wisconsin.gov/adoption", process:"Orientation → Pre-service training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.wiadopt.com", subsidies:"Adoption subsidy, BadgerCare, non-recurring expenses" },
    WY: { agency:"Wyoming DFS", phone:"1-307-777-6285", website:"https://dfs.wyo.gov/child-and-family-services/adoption/", process:"Orientation → Training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
    DC: { agency:"DC CFSA", phone:"1-202-442-6100", website:"https://cfsa.dc.gov/service/adoption", process:"Orientation → PRIDE training → Home study → Match → Placement → Finalization", taxCredit:"Federal credit only", waitingChildren:"https://www.adoptuskids.org", subsidies:"Adoption subsidy, Medicaid, non-recurring expenses" },
};

// Save AI provider settings to localStorage
function saveAISettings() {
    const provider = document.getElementById('ai-provider')?.value || 'ollama';
    AI_CONFIG.provider = provider;
    localStorage.setItem('aiProvider', provider);
    
    // Ollama
    const ollamaModel = document.getElementById('model-select')?.value;
    if (ollamaModel) { AI_CONFIG.ollamaModel = ollamaModel; localStorage.setItem('ollamaModel', ollamaModel); }
    const ollamaKey = document.getElementById('ollama-api-key')?.value || '';
    AI_CONFIG.ollamaApiKey = ollamaKey; localStorage.setItem('ollamaApiKey', ollamaKey);
    
    // OpenAI
    const openaiModel = document.getElementById('openai-model')?.value;
    if (openaiModel) { AI_CONFIG.openaiModel = openaiModel; localStorage.setItem('openaiModel', openaiModel); }
    const openaiKey = document.getElementById('openai-api-key')?.value || '';
    AI_CONFIG.openaiApiKey = openaiKey; localStorage.setItem('openaiApiKey', openaiKey);
    
    // Anthropic
    const anthropicModel = document.getElementById('anthropic-model')?.value;
    if (anthropicModel) { AI_CONFIG.anthropicModel = anthropicModel; localStorage.setItem('anthropicModel', anthropicModel); }
    const anthropicKey = document.getElementById('anthropic-api-key')?.value || '';
    AI_CONFIG.anthropicApiKey = anthropicKey; localStorage.setItem('anthropicApiKey', anthropicKey);
    
    // Update UI visibility
    updateProviderUI();
}

// Toggle which provider config section is visible
function updateProviderUI() {
    const provider = AI_CONFIG.provider;
    document.querySelectorAll('.provider-config').forEach(el => {
        el.style.display = el.dataset.provider === provider ? 'block' : 'none';
    });
}

// Test connection for the current AI provider
async function testConnection() {
    const statusEl = document.getElementById('connection-status');
    const testBtn = document.querySelector('.test-btn');
    
    statusEl.textContent = 'Testing...';
    statusEl.className = 'loading';
    testBtn.disabled = true;
    
    // Save settings before testing
    saveAISettings();
    const provider = AI_CONFIG.provider;
    
    try {
        if (provider === 'openai') {
            // Test OpenAI directly
            if (!AI_CONFIG.openaiApiKey) { throw new Error('OpenAI API key is required'); }
            const res = await fetch('https://api.openai.com/v1/models', {
                headers: { 'Authorization': `Bearer ${AI_CONFIG.openaiApiKey}` }
            });
            if (res.ok) {
                statusEl.textContent = `✓ OpenAI connected! Model: ${AI_CONFIG.openaiModel}`;
                statusEl.className = 'success';
            } else {
                const e = await res.json().catch(()=>({}));
                throw new Error(e.error?.message || `OpenAI error ${res.status}`);
            }
        } else if (provider === 'anthropic') {
            // Test Anthropic via proxy
            if (!AI_CONFIG.anthropicApiKey) { throw new Error('Anthropic API key is required'); }
            const healthCheck = await fetch(`${AI_CONFIG.proxyHost}/health`).catch(() => null);
            if (!healthCheck || !healthCheck.ok) { throw new Error('Backend server not running. Run: npm run dev'); }
            const res = await fetch(`${AI_CONFIG.proxyHost}/api/anthropic`, {
            method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                    apiKey: AI_CONFIG.anthropicApiKey,
                    model: AI_CONFIG.anthropicModel,
                    system: 'You are a test.',
                    messages: [{ role: 'user', content: 'Say "HeartMatch connected!" in exactly those words.' }]
                })
            });
            if (res.ok) {
                statusEl.textContent = `✓ Anthropic connected! Model: ${AI_CONFIG.anthropicModel}`;
                statusEl.className = 'success';
            } else {
                const e = await res.json().catch(()=>({}));
                throw new Error(e.error || `Anthropic error ${res.status}`);
            }
        } else {
            // Ollama (default)
            const healthCheck = await fetch(`${AI_CONFIG.proxyHost}/health`).catch(() => null);
            if (!healthCheck || !healthCheck.ok) { throw new Error('Backend server not running. Run: npm run dev'); }
            const response = await fetch(`${AI_CONFIG.proxyHost}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: AI_CONFIG.ollamaModel,
                    messages: [{ role: 'user', content: 'Say "HeartMatch connected!" in exactly those words.' }],
                stream: false
            })
        });
        if (response.ok) {
                statusEl.textContent = `✓ Ollama connected! Model: ${AI_CONFIG.ollamaModel}`;
            statusEl.className = 'success';
        } else {
            const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `Ollama error ${response.status}`);
            }
        }
    } catch (error) {
        statusEl.textContent = `✗ ${error.message}`;
        statusEl.className = 'error';
        console.error('Connection error:', error);
    }
    
    testBtn.disabled = false;
}

// Update model selection
function setupModelSelector() {
    // Restore saved provider selection
    const savedProvider = AI_CONFIG.provider;
    const providerInput = document.getElementById('ai-provider');
    if (providerInput) providerInput.value = savedProvider;
    
    // Highlight the correct provider button
    document.querySelectorAll('.provider-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.provider === savedProvider);
    });
    
    // Show the right config section
    updateProviderUI();
    
    // Restore Ollama model
    const modelSelect = document.getElementById('model-select');
    if (modelSelect) {
        modelSelect.value = AI_CONFIG.ollamaModel;
        modelSelect.addEventListener('change', () => saveAISettings());
    }
    
    // Restore Ollama API key
    const ollamaKeyInput = document.getElementById('ollama-api-key');
    if (ollamaKeyInput) {
        ollamaKeyInput.value = AI_CONFIG.ollamaApiKey;
        ollamaKeyInput.addEventListener('change', () => saveAISettings());
    }
    
    // Restore OpenAI
    const openaiModelSelect = document.getElementById('openai-model');
    if (openaiModelSelect) {
        openaiModelSelect.value = AI_CONFIG.openaiModel;
        openaiModelSelect.addEventListener('change', () => saveAISettings());
    }
    const openaiKeyInput = document.getElementById('openai-api-key');
    if (openaiKeyInput) {
        openaiKeyInput.value = AI_CONFIG.openaiApiKey;
        openaiKeyInput.addEventListener('change', () => saveAISettings());
    }
    
    // Restore Anthropic
    const anthropicModelSelect = document.getElementById('anthropic-model');
    if (anthropicModelSelect) {
        anthropicModelSelect.value = AI_CONFIG.anthropicModel;
        anthropicModelSelect.addEventListener('change', () => saveAISettings());
    }
    const anthropicKeyInput = document.getElementById('anthropic-api-key');
    if (anthropicKeyInput) {
        anthropicKeyInput.value = AI_CONFIG.anthropicApiKey;
        anthropicKeyInput.addEventListener('change', () => saveAISettings());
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
    
    // Initialize Bridge Connection
    initBridge();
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
    
    const adopt = STATE_ADOPTION_DATA[stateCode] || {};
    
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
        
        ${adopt.agency ? `
        <div class="state-card adoption-card">
            <div class="adoption-header">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" width="28" height="28"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <h2>${state.name} Adoption Resources</h2>
            </div>
            
            <div class="adoption-info-grid">
                <div class="adopt-info-item">
                    <div class="adopt-label">Lead Agency</div>
                    <div class="adopt-value">${adopt.agency}</div>
                </div>
                <div class="adopt-info-item">
                    <div class="adopt-label">Phone</div>
                    <div class="adopt-value"><a href="tel:${adopt.phone.replace(/\D/g,'')}" class="adopt-link">${adopt.phone}</a></div>
                </div>
                <div class="adopt-info-item">
                    <div class="adopt-label">Tax Credits</div>
                    <div class="adopt-value highlight">${adopt.taxCredit}</div>
                </div>
                <div class="adopt-info-item">
                    <div class="adopt-label">Financial Subsidies</div>
                    <div class="adopt-value">${adopt.subsidies}</div>
                </div>
            </div>
            
            <h3>Adoption Process in ${state.name}</h3>
            <div class="adoption-process">
                ${adopt.process.split(' → ').map((step, i) => `
                    <div class="process-step">
                        <div class="step-number">${i + 1}</div>
                        <div class="step-label">${step}</div>
                    </div>
                `).join('<div class="step-arrow">→</div>')}
            </div>
            
            <div class="adoption-links">
                <a href="${adopt.website}" class="resource-link adopt-btn" onclick="openExternalLink(event, '${adopt.website}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
                    State Adoption Website
                </a>
                <a href="${adopt.waitingChildren}" class="resource-link adopt-btn adopt-btn-secondary" onclick="openExternalLink(event, '${adopt.waitingChildren}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    View Waiting Children
                </a>
            </div>
        </div>
        ` : ''}
        
        <div class="state-card">
            <h3>Contact Information</h3>
            <p>For specific questions about ${state.name}'s foster care programs, contact your local Department of Children and Family Services or equivalent agency.</p>
            <p><strong>Tip:</strong> Ask Heart in the chat for specific resources and contact information for ${state.name}.</p>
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
    
    // Show loading state with bouncing dots
    const loadingId = addMessageToChat('assistant', '<div class="typing-indicator"><span></span><span></span><span></span></div>');
    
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
    
    const provider = AI_CONFIG.provider;
    
    // ─── OPENAI (direct from browser – CORS-friendly) ───
    if (provider === 'openai' && AI_CONFIG.openaiApiKey) {
        try {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${AI_CONFIG.openaiApiKey}` },
                body: JSON.stringify({
                    model: AI_CONFIG.openaiModel,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        ...conversationHistory.slice(-10),
                        { role: 'user', content: message }
                    ]
                })
            });
            if (!res.ok) { const e = await res.json().catch(()=>({})); throw new Error(e.error?.message || `OpenAI error ${res.status}`); }
            const data = await res.json();
            return data.choices?.[0]?.message?.content || "I'm here for you.";
        } catch (err) {
            console.error('OpenAI call failed:', err);
            return getFallbackResponse(message);
        }
    }
    
    // ─── ANTHROPIC (via local proxy to avoid CORS) ───
    if (provider === 'anthropic' && AI_CONFIG.anthropicApiKey) {
        try {
            const res = await fetch(`${AI_CONFIG.proxyHost}/api/anthropic`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    apiKey: AI_CONFIG.anthropicApiKey,
                    model: AI_CONFIG.anthropicModel,
                    system: systemPrompt,
                    messages: [
                        ...conversationHistory.slice(-10).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })),
                        { role: 'user', content: message }
                    ]
                })
            });
            if (!res.ok) { const e = await res.json().catch(()=>({})); throw new Error(e.error || `Anthropic error ${res.status}`); }
            const data = await res.json();
            return data.content?.[0]?.text || data.message?.content || "I'm here for you.";
        } catch (err) {
            console.error('Anthropic call failed:', err);
            return getFallbackResponse(message);
        }
    }
    
    // ─── OLLAMA (via local proxy – default) ───
    try {
        const response = await fetch(`${AI_CONFIG.proxyHost}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: AI_CONFIG.ollamaModel,
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...conversationHistory.slice(-10),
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
    
    alert('Profile saved! Heart will remember you.');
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

// ═══════════════════════════════════════════════
// BRIDGE CONNECTION - Facilitated Parent/Child Notes
// ═══════════════════════════════════════════════

// Bridge data stored in localStorage
let bridgeConnections = [];   // { id, parentName, childName, socialWorker, status, createdAt, matchNotes }
let bridgeNotes = [];         // { id, connectionId, from, fromRole, text, status, createdAt, reviewedBy, reviewedAt, flagReason }
let bridgeRequests = [];      // { id, role, name, about, lookingFor, status, createdAt }

function loadBridgeData() {
    try {
        bridgeConnections = JSON.parse(localStorage.getItem('heartmatch_bridge_connections') || '[]');
        bridgeNotes = JSON.parse(localStorage.getItem('heartmatch_bridge_notes') || '[]');
        bridgeRequests = JSON.parse(localStorage.getItem('heartmatch_bridge_requests') || '[]');
    } catch (e) {
        console.error('Error loading bridge data:', e);
        bridgeConnections = [];
        bridgeNotes = [];
        bridgeRequests = [];
    }
}

function saveBridgeData() {
    localStorage.setItem('heartmatch_bridge_connections', JSON.stringify(bridgeConnections));
    localStorage.setItem('heartmatch_bridge_notes', JSON.stringify(bridgeNotes));
    localStorage.setItem('heartmatch_bridge_requests', JSON.stringify(bridgeRequests));
}

// Initialize Bridge Connection feature
function initBridge() {
    loadBridgeData();
    setupBridgeTabs();
    renderBridgeConnections();
    renderModQueue('pending');
    updateModBadge();
    setupNoteCharCount();

    // If no demo data, add sample connections to showcase the feature
    if (bridgeConnections.length === 0) {
        addDemoBridgeData();
    }
}

function addDemoBridgeData() {
    const now = Date.now();
    bridgeConnections = [
        {
            id: 'conn-demo-1',
            parentName: 'Sarah',
            childName: 'Marcus',
            socialWorker: 'Ms. Rivera',
            status: 'active',
            createdAt: now - 7 * 86400000,
            matchNotes: 'Sarah expressed interest in supporting older teens. Marcus is looking for a stable family connection.'
        },
        {
            id: 'conn-demo-2',
            parentName: 'David & Kim',
            childName: 'Aisha',
            socialWorker: 'Mr. Thompson',
            status: 'active',
            createdAt: now - 3 * 86400000,
            matchNotes: 'David and Kim have experience with younger children. Aisha has expressed wanting a family with siblings.'
        }
    ];

    bridgeNotes = [
        {
            id: 'note-demo-1',
            connectionId: 'conn-demo-1',
            from: 'Sarah',
            fromRole: 'parent',
            text: "Hi Marcus! My name is Sarah. I love hiking and cooking, and I have a really silly dog named Biscuit. I heard you like basketball - I'd love to hear about your favorite team!",
            status: 'approved',
            createdAt: now - 6 * 86400000,
            reviewedBy: 'Ms. Rivera',
            reviewedAt: now - 6 * 86400000 + 3600000
        },
        {
            id: 'note-demo-2',
            connectionId: 'conn-demo-1',
            from: 'Marcus',
            fromRole: 'youth',
            text: "Hey Sarah. Biscuit sounds cool, what kind of dog? I'm into the Celtics. I also like drawing and video games. Do you have a yard?",
            status: 'approved',
            createdAt: now - 5 * 86400000,
            reviewedBy: 'Ms. Rivera',
            reviewedAt: now - 5 * 86400000 + 7200000
        },
        {
            id: 'note-demo-3',
            connectionId: 'conn-demo-1',
            from: 'Sarah',
            fromRole: 'parent',
            text: "Biscuit is a golden retriever - total goofball! And yes, I have a big yard with a basketball hoop actually. I'd love to see some of your drawings someday if you'd like to share them.",
            status: 'pending',
            createdAt: now - 2 * 86400000
        },
        {
            id: 'note-demo-4',
            connectionId: 'conn-demo-2',
            from: 'David & Kim',
            fromRole: 'parent',
            text: "Hi Aisha! We're David and Kim. We have two kids - Jaylen (10) and Maya (7) - who are so excited to meet you! We love game nights, trips to the park, and Maya insists I tell you we make the best mac and cheese. What do you like to do for fun?",
            status: 'pending',
            createdAt: now - 1 * 86400000
        }
    ];

    saveBridgeData();
    renderBridgeConnections();
    renderModQueue('pending');
    updateModBadge();
}

function setupBridgeTabs() {
    const tabs = document.querySelectorAll('.bridge-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            document.querySelectorAll('.bridge-panel').forEach(p => p.classList.remove('active'));
            const panelId = tab.dataset.bridgeTab + '-panel';
            document.getElementById(panelId)?.classList.add('active');

            // Refresh relevant panel
            if (tab.dataset.bridgeTab === 'my-connections') {
                renderBridgeConnections();
            } else if (tab.dataset.bridgeTab === 'send-note') {
                populateNoteRecipients();
            } else if (tab.dataset.bridgeTab === 'moderation') {
                renderModQueue('pending');
                renderAllConnectionsForMod();
            }
        });
    });
}

// ─── Connection rendering ───
function renderBridgeConnections() {
    const grid = document.getElementById('bridge-connections-grid');
    const emptyState = document.getElementById('bridge-empty-state');
    if (!grid) return;

    const userRole = localStorage.getItem('userRole') || 'youth';
    const activeConns = bridgeConnections.filter(c => c.status === 'active');

    if (activeConns.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'flex';
        return;
    }
    if (emptyState) emptyState.style.display = 'none';

    grid.innerHTML = activeConns.map(conn => {
        const noteCount = bridgeNotes.filter(n => n.connectionId === conn.id && n.status === 'approved').length;
        const pendingCount = bridgeNotes.filter(n => n.connectionId === conn.id && n.status === 'pending').length;
        const lastNote = bridgeNotes
            .filter(n => n.connectionId === conn.id && n.status === 'approved')
            .sort((a, b) => b.createdAt - a.createdAt)[0];
        const daysSinceCreation = Math.floor((Date.now() - conn.createdAt) / 86400000);

        return `
            <div class="bridge-connection-card">
                <div class="bridge-card-header">
                    <div class="bridge-card-avatars">
                        <div class="bridge-avatar parent-avatar">${conn.parentName[0]}</div>
                        <div class="bridge-avatar-bridge">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                        </div>
                        <div class="bridge-avatar child-avatar">${conn.childName[0]}</div>
                    </div>
                    <span class="bridge-card-status active">Active</span>
                </div>
                <div class="bridge-card-names">
                    <span class="bridge-name-parent">${conn.parentName}</span>
                    <span class="bridge-name-connector">&amp;</span>
                    <span class="bridge-name-child">${conn.childName}</span>
                </div>
                <div class="bridge-card-meta">
                    <span class="bridge-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        ${conn.socialWorker}
                    </span>
                    <span class="bridge-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        ${noteCount} note${noteCount !== 1 ? 's' : ''} exchanged
                    </span>
                    ${pendingCount > 0 ? `<span class="bridge-meta-item pending-item">${pendingCount} pending review</span>` : ''}
                </div>
                ${lastNote ? `
                    <div class="bridge-card-preview">
                        <span class="preview-from">${lastNote.from}:</span>
                        <span class="preview-text">${lastNote.text.substring(0, 80)}${lastNote.text.length > 80 ? '...' : ''}</span>
                    </div>
                ` : ''}
                <div class="bridge-card-footer">
                    <span class="bridge-card-date">Connected ${daysSinceCreation} day${daysSinceCreation !== 1 ? 's' : ''} ago</span>
                    <button class="bridge-write-btn" onclick="openNoteForConnection('${conn.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        Write a Note
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ─── New connection form ───
function showNewConnectionForm() {
    document.getElementById('new-connection-form').style.display = 'block';
    // Pre-fill name from profile
    const nameInput = document.getElementById('bridge-name');
    if (nameInput && userProfile?.name) {
        nameInput.value = userProfile.name;
    }
    // Set role from settings
    const roleSelect = document.getElementById('bridge-role');
    const savedRole = localStorage.getItem('userRole') || 'youth';
    if (roleSelect) {
        roleSelect.value = savedRole === 'parent' ? 'parent' : 'youth';
    }
}

function hideNewConnectionForm() {
    document.getElementById('new-connection-form').style.display = 'none';
}

function submitConnectionRequest() {
    const role = document.getElementById('bridge-role')?.value;
    const name = document.getElementById('bridge-name')?.value?.trim();
    const about = document.getElementById('bridge-about')?.value?.trim();
    const lookingFor = document.getElementById('bridge-looking-for')?.value?.trim();

    if (!name) {
        alert('Please enter your first name.');
        return;
    }

    const request = {
        id: 'req-' + Date.now(),
        role,
        name,
        about: about || '',
        lookingFor: lookingFor || '',
        status: 'pending',
        createdAt: Date.now()
    };

    bridgeRequests.push(request);
    saveBridgeData();

    // Clear form
    document.getElementById('bridge-about').value = '';
    document.getElementById('bridge-looking-for').value = '';
    hideNewConnectionForm();

    alert(`Thank you, ${name}! Your connection request has been submitted. A social worker will review your request and find a suitable match. You'll be notified when a bridge connection is established.`);
}

// ─── Note sending ───
function populateNoteRecipients() {
    const select = document.getElementById('bridge-note-recipient');
    if (!select) return;

    const activeConns = bridgeConnections.filter(c => c.status === 'active');
    select.innerHTML = '<option value="">Select a connection...</option>' +
        activeConns.map(c => `<option value="${c.id}">${c.parentName} & ${c.childName}</option>`).join('');

    // Set up change handler
    select.onchange = () => {
        const connId = select.value;
        if (connId) {
            renderNoteThread(connId);
            document.getElementById('bridge-note-compose').style.display = 'block';
            document.getElementById('bridge-thread-empty').style.display = 'none';
            const conn = bridgeConnections.find(c => c.id === connId);
            if (conn) {
                document.getElementById('compose-to-name').textContent = `To: ${conn.parentName} & ${conn.childName}`;
            }
        } else {
            document.getElementById('bridge-note-compose').style.display = 'none';
            document.getElementById('bridge-thread-empty').style.display = 'block';
            document.getElementById('bridge-note-thread').innerHTML = '<div class="bridge-thread-empty" id="bridge-thread-empty"><p>Select a connection above to see your note history and send a new note.</p></div>';
        }
    };
}

function renderNoteThread(connectionId) {
    const thread = document.getElementById('bridge-note-thread');
    if (!thread) return;

    const conn = bridgeConnections.find(c => c.id === connectionId);
    const notes = bridgeNotes
        .filter(n => n.connectionId === connectionId && n.status === 'approved')
        .sort((a, b) => a.createdAt - b.createdAt);

    if (notes.length === 0) {
        thread.innerHTML = `
            <div class="bridge-thread-start">
                <div class="thread-start-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="32" height="32"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </div>
                <h4>The beginning of a bridge</h4>
                <p>This is the start of the connection between ${conn?.parentName || 'the family'} and ${conn?.childName || 'the child'}. Send the first note to begin building trust!</p>
            </div>
        `;
        return;
    }

    thread.innerHTML = notes.map(note => {
        const date = new Date(note.createdAt);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const isParent = note.fromRole === 'parent';

        return `
            <div class="bridge-note-bubble ${isParent ? 'note-from-parent' : 'note-from-child'}">
                <div class="note-bubble-header">
                    <span class="note-bubble-avatar">${note.from[0]}</span>
                    <span class="note-bubble-name">${note.from}</span>
                    <span class="note-bubble-role">${isParent ? 'Family' : 'Youth'}</span>
                    <span class="note-bubble-date">${dateStr}</span>
                </div>
                <div class="note-bubble-text">${note.text}</div>
                <div class="note-bubble-footer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    Reviewed by ${note.reviewedBy || 'social worker'}
                </div>
            </div>
        `;
    }).join('');

    // Scroll to bottom of thread
    thread.scrollTop = thread.scrollHeight;
}

function setupNoteCharCount() {
    const textarea = document.getElementById('bridge-note-text');
    const counter = document.getElementById('note-char-count');
    if (textarea && counter) {
        textarea.addEventListener('input', () => {
            counter.textContent = `${textarea.value.length} / 1000`;
        });
    }
}

function sendBridgeNote() {
    const connId = document.getElementById('bridge-note-recipient')?.value;
    const text = document.getElementById('bridge-note-text')?.value?.trim();

    if (!connId) {
        alert('Please select a connection.');
        return;
    }
    if (!text) {
        alert('Please write a note before sending.');
        return;
    }

    const conn = bridgeConnections.find(c => c.id === connId);
    const userRole = localStorage.getItem('userRole') || 'youth';
    const userName = userProfile?.name || (userRole === 'parent' ? conn?.parentName : conn?.childName) || 'Anonymous';

    const note = {
        id: 'note-' + Date.now(),
        connectionId: connId,
        from: userName,
        fromRole: userRole === 'parent' ? 'parent' : 'youth',
        text: text,
        status: 'pending',
        createdAt: Date.now()
    };

    bridgeNotes.push(note);
    saveBridgeData();

    // Clear textarea
    document.getElementById('bridge-note-text').value = '';
    document.getElementById('note-char-count').textContent = '0 / 1000';

    // Update mod badge
    updateModBadge();

    // Refresh thread view
    renderNoteThread(connId);

    alert('Your note has been submitted! A social worker will review it before delivering it to your connection. This keeps everyone safe.');
}

function openNoteForConnection(connId) {
    // Switch to Send a Note tab
    document.querySelectorAll('.bridge-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.bridge-tab[data-bridge-tab="send-note"]').classList.add('active');
    document.querySelectorAll('.bridge-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('send-note-panel').classList.add('active');

    populateNoteRecipients();

    // Select the right connection
    const select = document.getElementById('bridge-note-recipient');
    if (select) {
        select.value = connId;
        select.dispatchEvent(new Event('change'));
    }
}

// ─── Moderation (Social Worker) ───
function renderModQueue(filter) {
    const queue = document.getElementById('bridge-mod-queue');
    const emptyEl = document.getElementById('bridge-mod-empty');
    if (!queue) return;

    let notes;
    if (filter === 'all') {
        notes = [...bridgeNotes].sort((a, b) => b.createdAt - a.createdAt);
    } else {
        notes = bridgeNotes
            .filter(n => n.status === filter)
            .sort((a, b) => b.createdAt - a.createdAt);
    }

    // Update pending count
    const pendingCount = bridgeNotes.filter(n => n.status === 'pending').length;
    const pendingCountEl = document.getElementById('pending-count');
    if (pendingCountEl) pendingCountEl.textContent = pendingCount;

    if (notes.length === 0) {
        queue.innerHTML = '';
        if (emptyEl) emptyEl.style.display = 'flex';
        return;
    }
    if (emptyEl) emptyEl.style.display = 'none';

    queue.innerHTML = notes.map(note => {
        const conn = bridgeConnections.find(c => c.id === note.connectionId);
        const date = new Date(note.createdAt);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
        const isParent = note.fromRole === 'parent';

        return `
            <div class="bridge-mod-card ${note.status}">
                <div class="mod-card-header">
                    <div class="mod-card-route">
                        <span class="mod-from">${note.from}</span>
                        <span class="mod-arrow">&#8594;</span>
                        <span class="mod-to">${isParent ? conn?.childName : conn?.parentName}</span>
                    </div>
                    <span class="mod-status-badge ${note.status}">${note.status}</span>
                </div>
                <div class="mod-card-connection">
                    Connection: ${conn?.parentName || '?'} &amp; ${conn?.childName || '?'} &bull; ${dateStr}
                </div>
                <div class="mod-card-text">${note.text}</div>
                ${note.flagReason ? `<div class="mod-card-flag-reason">Flag reason: ${note.flagReason}</div>` : ''}
                ${note.status === 'pending' ? `
                    <div class="mod-card-actions">
                        <button class="mod-approve-btn" onclick="approveNote('${note.id}')">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>
                            Approve &amp; Deliver
                        </button>
                        <button class="mod-flag-btn" onclick="flagNote('${note.id}')">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                            Flag for Review
                        </button>
                    </div>
                ` : ''}
                ${note.status === 'approved' ? `
                    <div class="mod-card-reviewed">
                        Approved by ${note.reviewedBy || 'social worker'} on ${note.reviewedAt ? new Date(note.reviewedAt).toLocaleDateString() : 'N/A'}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function approveNote(noteId) {
    const note = bridgeNotes.find(n => n.id === noteId);
    if (!note) return;

    note.status = 'approved';
    note.reviewedBy = userProfile?.name || 'Social Worker';
    note.reviewedAt = Date.now();
    saveBridgeData();
    renderModQueue(getCurrentModFilter());
    updateModBadge();
    renderBridgeConnections();
}

function flagNote(noteId) {
    const reason = prompt('Why is this note being flagged? (This will not be shared with the sender or recipient.)');
    if (reason === null) return; // cancelled

    const note = bridgeNotes.find(n => n.id === noteId);
    if (!note) return;

    note.status = 'flagged';
    note.flagReason = reason || 'Flagged for review';
    note.reviewedBy = userProfile?.name || 'Social Worker';
    note.reviewedAt = Date.now();
    saveBridgeData();
    renderModQueue(getCurrentModFilter());
    updateModBadge();
}

function filterModNotes(filter) {
    document.querySelectorAll('.bridge-mod-filter').forEach(f => f.classList.remove('active'));
    document.querySelector(`.bridge-mod-filter[data-filter="${filter}"]`)?.classList.add('active');
    renderModQueue(filter);
}

function getCurrentModFilter() {
    const activeFilter = document.querySelector('.bridge-mod-filter.active');
    return activeFilter?.dataset?.filter || 'pending';
}

function updateModBadge() {
    const pending = bridgeNotes.filter(n => n.status === 'pending').length;
    const badge = document.getElementById('mod-badge');
    if (badge) {
        if (pending > 0) {
            badge.textContent = pending;
            badge.style.display = 'inline-flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

// ─── Social Worker: Create match ───
function createBridgeMatch() {
    const parentName = document.getElementById('match-parent-name')?.value?.trim();
    const childName = document.getElementById('match-child-name')?.value?.trim();
    const notes = document.getElementById('match-notes')?.value?.trim();

    if (!parentName || !childName) {
        alert('Please enter both the family name and child name.');
        return;
    }

    const conn = {
        id: 'conn-' + Date.now(),
        parentName,
        childName,
        socialWorker: userProfile?.name || 'Social Worker',
        status: 'active',
        createdAt: Date.now(),
        matchNotes: notes || ''
    };

    bridgeConnections.push(conn);
    saveBridgeData();

    // Clear form
    document.getElementById('match-parent-name').value = '';
    document.getElementById('match-child-name').value = '';
    document.getElementById('match-notes').value = '';

    renderAllConnectionsForMod();
    renderBridgeConnections();

    alert(`Bridge connection created between ${parentName} and ${childName}! Both parties can now exchange notes through the Bridge Connection feature.`);
}

function renderAllConnectionsForMod() {
    const container = document.getElementById('bridge-all-connections');
    if (!container) return;

    if (bridgeConnections.length === 0) {
        container.innerHTML = '<p class="mod-no-connections">No connections created yet.</p>';
        return;
    }

    container.innerHTML = bridgeConnections.map(conn => {
        const noteCount = bridgeNotes.filter(n => n.connectionId === conn.id).length;
        const approvedCount = bridgeNotes.filter(n => n.connectionId === conn.id && n.status === 'approved').length;
        const daysSince = Math.floor((Date.now() - conn.createdAt) / 86400000);

        return `
            <div class="bridge-mod-connection-card">
                <div class="mod-conn-names">
                    <strong>${conn.parentName}</strong> &amp; <strong>${conn.childName}</strong>
                </div>
                <div class="mod-conn-meta">
                    Facilitator: ${conn.socialWorker} &bull; ${daysSince}d ago &bull; ${approvedCount}/${noteCount} notes delivered
                </div>
                <span class="bridge-card-status ${conn.status}">${conn.status}</span>
            </div>
        `;
    }).join('');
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
window.saveAISettings = saveAISettings;
window.updateProviderUI = updateProviderUI;
window.showNewConnectionForm = showNewConnectionForm;
window.hideNewConnectionForm = hideNewConnectionForm;
window.submitConnectionRequest = submitConnectionRequest;
window.sendBridgeNote = sendBridgeNote;
window.openNoteForConnection = openNoteForConnection;
window.approveNote = approveNote;
window.flagNote = flagNote;
window.filterModNotes = filterModNotes;
window.createBridgeMatch = createBridgeMatch;
