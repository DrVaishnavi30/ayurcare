// --- 1. EXPANDED HERBS DATABASE ---
const herbsDatabase = [
    { name: "Ashwagandha", botanical: "Withania somnifera", dosha: "Balances Vata & Kapha", benefits: ["Reduces Stress & Anxiety", "Improves Sleep Quality", "Boosts Physical Energy"], icon: "🌿" },
    { name: "Tulsi (Holy Basil)", botanical: "Ocimum sanctum", dosha: "Balances Vata & Kapha", benefits: ["Boosts Immunity", "Supports Respiratory Health", "Natural Stress Reliever"], icon: "🌱" },
    { name: "Turmeric", botanical: "Curcuma longa", dosha: "Balances All Doshas", benefits: ["Powerful Anti-inflammatory", "Promotes Skin Health", "Supports Joint Mobility"], icon: "🪴" },
    { name: "Triphala", botanical: "Amla, Bibhitaki, Haritaki", dosha: "Balances All Doshas", benefits: ["Gentle Digestive Detox", "Improves Eye Health", "Enhances Immunity"], icon: "🍃" },
    { name: "Brahmi", botanical: "Bacopa monnieri", dosha: "Balances Pitta & Kapha", benefits: ["Enhances Memory & Focus", "Supports Nervous System", "Promotes Calmness"], icon: "🌿" },
    { name: "Shatavari", botanical: "Asparagus racemosus", dosha: "Balances Vata & Pitta", benefits: ["Supports Hormonal Balance", "Enhances Reproductive Health", "Cooling & Soothing"], icon: "🌾" },
    { name: "Neem", botanical: "Azadirachta indica", dosha: "Balances Pitta & Kapha", benefits: ["Natural Blood Purifier", "Deep Skin Detox", "Strong Antibacterial Properties"], icon: "🌳" },
    { name: "Amla", botanical: "Phyllanthus emblica", dosha: "Balances All Doshas (esp. Pitta)", benefits: ["Extremely Rich in Vitamin C", "Promotes Hair Growth", "High Antioxidant Levels"], icon: "🍏" },
    { name: "Ginger", botanical: "Zingiber officinale", dosha: "Balances Vata & Kapha", benefits: ["Ignites Digestive Fire", "Relieves Nausea", "Anti-inflammatory"], icon: "🫚" },
    { name: "Garlic", botanical: "Allium sativum", dosha: "Balances Vata & Kapha", benefits: ["Supports Heart Health", "Boosts Immune System", "Natural Antimicrobial"], icon: "🧄" },
    { name: "Licorice (Mulethi)", botanical: "Glycyrrhiza glabra", dosha: "Balances Vata & Pitta", benefits: ["Relieves Sore Throat", "Soothes Acid Reflux", "Supports Adrenal Glands"], icon: "🪵" },
    { name: "Guduchi (Giloy)", botanical: "Tinospora cordifolia", dosha: "Balances All Doshas", benefits: ["Ultimate Immunity Booster", "Natural Fever Reducer", "Systemic Detoxifier"], icon: "🌿" },
    { name: "Gotu Kola", botanical: "Centella asiatica", dosha: "Balances Pitta & Kapha", benefits: ["Enhances Brain Function", "Accelerates Skin Healing", "Improves Circulation"], icon: "☘️" },
    { name: "Arjuna", botanical: "Terminalia arjuna", dosha: "Balances Pitta & Kapha", benefits: ["Promotes Heart Health", "Regulates Blood Pressure", "Emotional Balance"], icon: "🌳" },
    { name: "Shilajit", botanical: "Asphaltum punjabianum", dosha: "Balances All Doshas", benefits: ["Increases Stamina", "Enhances Mineral Absorption", "Anti-aging Properties"], icon: "🪨" },
    { name: "Cardamom", botanical: "Elettaria cardamomum", dosha: "Balances All Doshas", benefits: ["Natural Breath Freshener", "Aids Digestion", "Clears Respiratory Tract"], icon: "🌱" },
    { name: "Cinnamon", botanical: "Cinnamomum verum", dosha: "Balances Vata & Kapha", benefits: ["Balances Blood Sugar", "Improves Circulation", "Warming Effect"], icon: "🪵" },
    { name: "Fennel", botanical: "Foeniculum vulgare", dosha: "Balances All Doshas", benefits: ["Aids Digestion", "Cooling Effect on Body", "Reduces Gas & Bloating"], icon: "🌿" },
    { name: "Cumin", botanical: "Cuminum cyminum", dosha: "Balances Vata & Kapha", benefits: ["Boosts Metabolism", "Enhances Nutrient Absorption", "Systemic Detox"], icon: "🌱" },
    { name: "Bhringraj", botanical: "Eclipta prostrata", dosha: "Balances Vata & Kapha", benefits: ["Promotes Hair Growth", "Liver Detoxifier", "Calms the Mind"], icon: "🌻" }
];

// --- 2. DOM ELEMENTS & LOGIC ---
const herbsContainer = document.getElementById('herbs-results');
const herbSearch = document.getElementById('herb-search');

function renderHerbs(herbs) {
    if(!herbsContainer) return;
    herbsContainer.innerHTML = '';
    
    if (herbs.length === 0) {
        herbsContainer.innerHTML = `<p style="text-align:center; grid-column: 1 / -1; font-weight: 500;">No herbs found matching your search. Try another keyword!</p>`;
        return;
    }

    herbs.forEach(herb => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <div class="icon">${herb.icon}</div>
            <h3>${herb.name}</h3>
            <p style="font-style: italic; color: var(--primary); margin-bottom: 10px; font-size: 0.9rem;">${herb.botanical}</p>
            <p style="font-size: 0.9rem; margin-bottom: 15px; color: var(--accent); font-weight: 600;">${herb.dosha}</p>
            <div style="text-align: left; background: var(--bg); padding: 12px; border-radius: 8px;">
                <ul style="list-style-position: inside; font-size: 0.9rem; color: var(--text-main);">
                    ${herb.benefits.map(b => `<li>${b}</li>`).join('')}
                </ul>
            </div>
        `;
        herbsContainer.appendChild(card);
    });
}

if(herbSearch) {
    herbSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = herbsDatabase.filter(h => 
            h.name.toLowerCase().includes(query) || 
            h.benefits.some(b => b.toLowerCase().includes(query)) ||
            h.botanical.toLowerCase().includes(query)
        );
        renderHerbs(filtered);
    });
}

// Initial render when script loads
document.addEventListener('DOMContentLoaded', () => {
    if(herbsContainer) renderHerbs(herbsDatabase);
    renderHerbOfTheDay();
});

// --- 3. HERB OF THE DAY LOGIC ---
function renderHerbOfTheDay() {
    const container = document.getElementById('herb-of-the-day');
    if (!container) return;

    // Calculate a consistent index based on the current day of the year
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const herb = herbsDatabase[dayOfYear % herbsDatabase.length];

    container.innerHTML = `
        <div style="font-size: 4rem;">${herb.icon}</div>
        <div>
            <p style="text-transform: uppercase; letter-spacing: 1px; font-size: 0.8rem; color: var(--accent); font-weight: bold; margin-bottom: 5px;">🌿 Herb of the Day</p>
            <h3 style="font-size: 1.8rem; margin-bottom: 5px;">${herb.name} <span style="font-size: 1rem; font-style: italic; color: var(--text-muted); font-weight: normal;">(${herb.botanical})</span></h3>
            <p style="color: var(--primary); font-weight: 600; font-size: 0.9rem; margin-bottom: 10px;">${herb.dosha}</p>
            <p style="color: var(--text-main);">${herb.benefits.join(' • ')}</p>
        </div>
    `;
}