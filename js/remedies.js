// --- 1. EXPANDED REMEDIES DATABASE ---
const remediesDatabase = [
    { ailment: "Common Cold", dosha: "Kapha & Vata Imbalance", treatments: ["Ginger tea with raw honey", "Turmeric milk before bed", "Steam inhalation with eucalyptus oil"], prep: "Boil 1 inch of crushed ginger in 2 cups of water until reduced to half. Let it cool slightly, then add 1 tsp raw honey." },
    { ailment: "Acid Reflux / Heartburn", dosha: "Pitta Imbalance", treatments: ["Fennel seed (Saunf) tea", "Cold milk", "Aloe vera juice in the morning"], prep: "Chew 1 tsp of fennel seeds after meals, or steep them in hot water for 10 minutes to make a cooling tea." },
    { ailment: "Insomnia & Restlessness", dosha: "Vata Imbalance", treatments: ["Warm milk with nutmeg", "Ashwagandha root powder", "Warm sesame oil foot massage"], prep: "Mix 1/2 tsp of Ashwagandha powder and a pinch of nutmeg in warm milk. Drink 30 minutes before bedtime." },
    { ailment: "Joint Pain & Stiffness", dosha: "Vata Imbalance", treatments: ["Warm Castor oil massage", "Turmeric and ginger paste", "Epsom salt bath"], prep: "Massage warm castor or sesame oil onto the affected joints for 15 minutes before taking a warm shower." },
    { ailment: "Hair Fall & Thinning", dosha: "Pitta & Vata Imbalance", treatments: ["Bhringraj oil scalp massage", "Drinking fresh Amla juice daily", "Neem leaf paste mask"], prep: "Gently massage warm Bhringraj oil into the scalp twice a week. Leave it overnight for maximum absorption." },
    { ailment: "Acne & Pimples", dosha: "Pitta Imbalance", treatments: ["Neem and Turmeric paste", "Pure Aloe vera gel", "Cooling Coriander seed tea"], prep: "Mix 1 tsp of neem powder with a pinch of turmeric and rose water. Apply to affected areas for 15 minutes, then rinse." },
    { ailment: "Constipation", dosha: "Vata Imbalance", treatments: ["Triphala powder with warm water", "Soaked raisins or figs", "A spoonful of Ghee in warm milk"], prep: "Take 1 tsp of Triphala powder with a glass of warm water right before bedtime." },
    { ailment: "Stress & Anxiety", dosha: "Vata Imbalance", treatments: ["Brahmi tea", "Pranayama (Deep breathing)", "Daily Ashwagandha supplement"], prep: "Steep 1 tsp of Brahmi leaves in hot water for 10 minutes. Drink twice daily to calm the nervous system." },
    { ailment: "Dry Cough", dosha: "Vata Imbalance", treatments: ["Licorice (Mulethi) root chew", "Honey and freshly ground black pepper", "Warm water hydration"], prep: "Mix 1 tsp of honey with a pinch of black pepper. Consume 2-3 times a day to coat and soothe the throat." },
    { ailment: "Wet Cough (Mucus)", dosha: "Kapha Imbalance", treatments: ["Ginger and Tulsi juice", "Pippali (Long pepper) with honey", "Avoid dairy products"], prep: "Crush a handful of fresh Tulsi leaves and ginger to extract 1 tsp of juice. Mix with honey and consume." },
    { ailment: "Tension Headache", dosha: "Vata Imbalance", treatments: ["Warm sesame oil on forehead", "Rest in a dark, quiet room", "Chamomile tea"], prep: "Gently rub warm sesame or Brahmi oil on the temples and forehead in circular motions." },
    { ailment: "Migraine", dosha: "Pitta Imbalance", treatments: ["Sandalwood paste on forehead", "Coriander tea", "Avoid direct sunlight and screens"], prep: "Apply a cooling paste made of sandalwood powder and rose water to the forehead for 20 minutes." },
    { ailment: "Indigestion & Bloating", dosha: "Vata Imbalance", treatments: ["CCF (Cumin, Coriander, Fennel) tea", "Chew fresh ginger with rock salt", "Asafoetida (Hing) paste on belly"], prep: "Boil equal parts cumin, coriander, and fennel seeds in water for 5-10 minutes. Strain and drink warm." },
    { ailment: "Menstrual Cramps", dosha: "Vata & Pitta Imbalance", treatments: ["Ajwain (Carom seeds) tea", "Warm ginger compress", "Aloe vera gel with a pinch of black pepper"], prep: "Boil 1 tsp of Ajwain in a cup of water until reduced. Drink warm to relieve pelvic tension." },
    { ailment: "Fatigue & Low Energy", dosha: "Kapha & Vata Imbalance", treatments: ["Shilajit resin in warm water", "Ashwagandha", "Morning sun salutations (Surya Namaskar)"], prep: "Dissolve a pea-sized amount of pure Shilajit in warm water or milk in the morning for sustained energy." }
];

// --- 2. DOM ELEMENTS & LOGIC ---
const remediesContainer = document.getElementById('remedies-results');
const remedySearch = document.getElementById('remedy-search');

function renderRemedies(remedies) {
    if(!remediesContainer) return;
    remediesContainer.innerHTML = '';
    
    if (remedies.length === 0) {
        remediesContainer.innerHTML = `<p style="text-align:center; grid-column: 1 / -1; font-weight: 500;">No remedies found matching your search. Try another ailment!</p>`;
        return;
    }

    remedies.forEach(rem => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <h3 style="margin-bottom: 5px;">${rem.ailment}</h3>
            <p style="color: var(--accent); font-weight: 600; font-size: 0.9rem; margin-bottom: 15px;">Target: ${rem.dosha}</p>
            <div style="text-align: left; margin-bottom: 15px;">
                <strong style="color: var(--primary);">Recommended Treatments:</strong>
                <ul style="list-style-position: inside; font-size: 0.9rem; color: var(--text-main); margin-top: 8px;">
                    ${rem.treatments.map(t => `<li style="margin-bottom: 4px;">${t}</li>`).join('')}
                </ul>
            </div>
            <div style="text-align: left; background: var(--bg); padding: 12px; border-radius: 8px; font-size: 0.85rem; border-left: 3px solid var(--secondary);">
                <strong>Preparation:</strong><br>
                <span style="color: var(--text-muted);">${rem.prep}</span>
            </div>
        `;
        remediesContainer.appendChild(card);
    });
}

if(remedySearch) {
    remedySearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = remediesDatabase.filter(r => 
            r.ailment.toLowerCase().includes(query) || 
            r.treatments.some(t => t.toLowerCase().includes(query))
        );
        renderRemedies(filtered);
    });
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    if(remediesContainer) renderRemedies(remediesDatabase);
});