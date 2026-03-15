// --- 1. COMPREHENSIVE DIET DATABASE ---
const dietDatabase = {
    vata: {
        immunity: {
            focus: "Warm, nourishing, and grounding foods to build strength and calm the nervous system.",
            morning: "Warm water with 1/2 tsp freshly grated ginger and a drop of honey.",
            breakfast: "Warm oatmeal cooked with warm milk, a pinch of cinnamon, and cooked sweet apples. (Example: 1 medium bowl).",
            lunch: "Soft lentil and rice stew (Kitchari) cooked with 1 tbsp melted butter (ghee), ginger, and turmeric. (Example: 1.5 cups with steamed carrots).",
            snack: "5-6 soaked peeled almonds and a warm herbal tea.",
            dinner: "Root vegetable soup (sweet potatoes, squash) with a side of warm grains. (Example: 1 bowl of soup, 1/2 cup rice or quinoa).",
            bedtime: "1 cup of warm turmeric milk with a pinch of nutmeg to promote deep sleep.",
            avoid: "Cold salads, raw vegetables, iced drinks, and excessive caffeine."
        },
        digestion: {
            focus: "Easy-to-digest, warming foods that stimulate digestion gently.",
            morning: "Warm tea made by boiling cumin, coriander, and fennel seeds.",
            breakfast: "Warm rice porridge with cardamom and a touch of melted butter (ghee). (Example: 1 small bowl).",
            lunch: "Steamed soft vegetables (zucchini, squash) with basmati rice and a cumin-coriander dressing. (Example: 1 cup rice, 1 cup veg).",
            snack: "Fresh sliced papaya (at room temperature).",
            dinner: "Light lentil soup (Dal) with a warm whole-wheat flatbread. (Example: 1 bowl Dal, 1 flatbread).",
            bedtime: "Warm water with a pinch of Triphala powder (an Ayurvedic digestive herb).",
            avoid: "Hard-to-digest beans, dry crackers, heavy meats, and cold water during meals."
        },
        weight: {
            focus: "Nourishing but not overly heavy foods, maintaining strict regular meal times.",
            morning: "Warm water with lemon juice.",
            breakfast: "Spiced cooked grains (like oats or quinoa) with a handful of mixed berries. (Example: 1 cup cooked grains).",
            lunch: "Baked salmon or firm tofu with roasted root vegetables and a little olive oil. (Example: 150g protein, 1 cup veg).",
            snack: "Small handful of lightly roasted pumpkin seeds.",
            dinner: "Warm pureed asparagus or squash soup. (Example: 1 large bowl).",
            bedtime: "Chamomile tea to curb late-night cravings.",
            avoid: "Skipping meals, dry/crunchy snack foods, refined sugar."
        }
    },
    pitta: {
        immunity: {
            focus: "Cooling, sweet, and mildly spiced foods to soothe internal body heat.",
            morning: "Room temperature water with 1 tbsp fresh aloe vera juice.",
            breakfast: "Sweet ripe fruits (melons, pears) followed by a bowl of warm oatmeal. (Example: 1 cup oats, 1/2 cup fruit).",
            lunch: "Basmati rice, steamed leafy greens, and a cooling yellow lentil soup (Dal). (Example: 1 cup rice, 1 cup dal, 1 cup greens).",
            snack: "Fresh coconut water or a sweet, juicy apple.",
            dinner: "Grain salad (like quinoa or rice) with cucumber, mint, and a light olive oil dressing. (Example: 1.5 cups of salad).",
            bedtime: "Cool milk (dairy or plant-based) with a pinch of cardamom.",
            avoid: "Spicy foods, tomatoes, garlic, sour fruits, and fermented foods."
        },
        digestion: {
            focus: "Cooling and hydrating foods that prevent acid reflux and acidity.",
            morning: "Coriander seed tea (steeped overnight in water and strained).",
            breakfast: "Light, cool rice cereal or sweet milk pudding. (Example: 1 medium bowl).",
            lunch: "Fresh salad with leafy greens, cucumber, and olive oil. (Example: 2 cups salad).",
            snack: "Ripe banana or 1/2 cup fresh aloe vera juice.",
            dinner: "Coconut milk-based vegetable curry with mild cooling spices like fennel. (Example: 1.5 cups curry).",
            bedtime: "A small glass of cool fennel tea.",
            avoid: "Deep-fried foods, excessively salty foods, and hot peppers."
        },
        weight: {
            focus: "Moderate portions of cooling foods with plenty of fiber.",
            morning: "Room temperature water with a squeeze of fresh lime.",
            breakfast: "Green smoothie with aloe vera, cucumber, and green apple. (Example: 1 large glass).",
            lunch: "Cooked grains (like oats or barley) with a generous portion of steamed leafy greens. (Example: 1 cup grains, 1.5 cups greens).",
            snack: "Celery sticks with a small amount of sunflower seed butter.",
            dinner: "Light lentil soup (Dal) with a side of steamed green vegetables. (Example: 1 bowl soup, 5-6 spears of asparagus).",
            bedtime: "Peppermint tea.",
            avoid: "Red meat, excess salt, alcohol, and sharp/sour foods."
        }
    },
    kapha: {
        immunity: {
            focus: "Warm, light, and spicy foods to clear congestion and boost energy.",
            morning: "Hot water with 1 tbsp raw honey and a pinch of black pepper.",
            breakfast: "Cooked apples with cloves, cinnamon, and ginger. (Example: 2 medium apples).",
            lunch: "Light grains (like quinoa or millet) with spicy roasted vegetables (broccoli, cauliflower). (Example: 3/4 cup grains, 1.5 cups veg).",
            snack: "A cup of hot ginger tea and a few spicy dry-roasted pumpkin seeds.",
            dinner: "Clear vegetable broth with plenty of garlic and ginger. (Example: 1.5-2 cups broth).",
            bedtime: "Warm water with a pinch of turmeric.",
            avoid: "Dairy products, heavy oils, sweets, and cold/damp foods."
        },
        digestion: {
            focus: "Stimulating and warming foods to speed up a slow metabolism.",
            morning: "Strong ginger tea to ignite the digestive fire.",
            breakfast: "1-2 slices of light, dry toast with bitter tea.",
            lunch: "Spiced lentils with steamed green vegetables (like spinach or asparagus). (Example: 1 cup lentils, 1 cup greens).",
            snack: "A handful of dry roasted chickpeas.",
            dinner: "Baked white fish or plant-based protein (like tofu) with a side of spicy sautéed greens. (Example: 150g protein, 1 cup greens).",
            bedtime: "Warm water with a pinch of Triphala powder (an Ayurvedic digestive herb).",
            avoid: "Cold foods, drinking excess water during meals, heavy desserts."
        },
        weight: {
            focus: "Extremely light, dry, and warming foods to reduce excess weight and water retention.",
            morning: "Hot water with fresh lemon and a dash of black or cayenne pepper.",
            breakfast: "Black tea with ginger, alongside 1/2 fresh grapefruit.",
            lunch: "Large mixed green salad with a spicy ginger and black pepper dressing. (Example: 3 cups salad).",
            snack: "Plain air-popped popcorn (no butter or oil).",
            dinner: "Spiced lentil soup cooked without butter or heavy oils. (Example: 1 large bowl).",
            bedtime: "Hot water only.",
            avoid: "All sweets, heavy root vegetables (except carrots), and nuts/seeds."
        }
    }
};

// --- 2. DOM ELEMENTS & LOGIC ---
const dietForm = document.getElementById('diet-form');
const dietResultContainer = document.getElementById('diet-plan-result');

function renderDietPlan(dosha, goal) {
    const plan = dietDatabase[dosha][goal];
    
    // Capitalize Dosha name for title
    const doshaTitle = dosha.charAt(0).toUpperCase() + dosha.slice(1);
    
    dietResultContainer.innerHTML = `
        <div class="result-card" style="margin-top: 30px; animation: fadeIn 0.5s ease; text-align: left;">
            <h3 style="color: var(--primary); font-size: 1.8rem; text-align: center;">Your Personalized ${doshaTitle} Diet Plan</h3>
            <p class="dosha-description" style="margin-bottom: 25px; text-align: center;"><strong>Focus:</strong> ${plan.focus}</p>
            
            <div style="background: var(--bg); padding: 25px; border-radius: 12px; border: 1px solid var(--border);">
                <div style="margin-bottom: 15px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                    <span style="color: var(--accent); font-weight: bold; font-size: 0.9rem;">07:00 AM • WAKING UP</span>
                    <p style="font-size: 1.05rem; margin-top: 5px;">🌅 ${plan.morning}</p>
                </div>
                <div style="margin-bottom: 15px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                    <span style="color: var(--accent); font-weight: bold; font-size: 0.9rem;">08:30 AM • BREAKFAST</span>
                    <p style="font-size: 1.05rem; margin-top: 5px;">🍳 ${plan.breakfast}</p>
                </div>
                <div style="margin-bottom: 15px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                    <span style="color: var(--accent); font-weight: bold; font-size: 0.9rem;">01:30 PM • LUNCH</span>
                    <p style="font-size: 1.05rem; margin-top: 5px;">🥗 ${plan.lunch}</p>
                </div>
                <div style="margin-bottom: 15px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                    <span style="color: var(--accent); font-weight: bold; font-size: 0.9rem;">04:30 PM • AFTERNOON SNACK</span>
                    <p style="font-size: 1.05rem; margin-top: 5px;">🍎 ${plan.snack}</p>
                </div>
                <div style="margin-bottom: 15px; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                    <span style="color: var(--accent); font-weight: bold; font-size: 0.9rem;">07:30 PM • DINNER</span>
                    <p style="font-size: 1.05rem; margin-top: 5px;">🍲 ${plan.dinner}</p>
                </div>
                <div style="margin-bottom: 15px;">
                    <span style="color: var(--accent); font-weight: bold; font-size: 0.9rem;">09:30 PM • BEDTIME</span>
                    <p style="font-size: 1.05rem; margin-top: 5px;">🌙 ${plan.bedtime}</p>
                </div>
                
                <div style="margin-top: 20px; padding-top: 15px; border-top: 2px solid #ffcccc;">
                    <p style="color: #e74c3c; font-size: 1.05rem;"><strong>🚫 Strictly Avoid:</strong> ${plan.avoid}</p>
                </div>
            </div>
            
            <div style="text-align: center;">
                <button class="btn btn-outline" style="margin-top: 25px;" onclick="printDietPlan('${dosha}', '${goal}')">Print This Plan</button>
            </div>
        </div>
    `;
    
    dietResultContainer.classList.remove('hidden');
    
    // Sync the form dropdowns to match the loaded/saved data
    if (document.getElementById('diet-dosha')) document.getElementById('diet-dosha').value = dosha;
    if (document.getElementById('diet-goal')) document.getElementById('diet-goal').value = goal;
}

// Custom print function for Diet Plan PDF
window.printDietPlan = function(dosha, goal) {
    const plan = dietDatabase[dosha][goal];
    const doshaTitle = dosha.charAt(0).toUpperCase() + dosha.slice(1);
    
    const goalDisplayNames = {
        'immunity': 'Boost Immunity',
        'digestion': 'Improve Digestion',
        'weight': 'Weight Management'
    };
    const friendlyGoalName = goalDisplayNames[goal] || goal.toUpperCase();

    const printHTML = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>AyurCare Diet Plan</title>
        <style>
            /* 0 margin-top removes default browser URL/Date header, keeping bottom margin preserves page numbers */
            @page { margin: 0mm 10mm 10mm 10mm; } 
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 15mm 20px 20px; color: #2C3E50; line-height: 1.4; font-size: 12px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .header { text-align: center; border-bottom: 2px solid #2E7D32; padding-bottom: 15px; margin-bottom: 20px; }
            .header h1 { color: #2E7D32; margin: 0 0 5px 0; font-size: 20px; }
            .header p { margin: 0; color: #7F8C8D; font-size: 11px; }
            .doctor-name { font-size: 14px; font-weight: bold; color: #2C3E50; margin: 5px 0 !important; }
            .section { margin-bottom: 20px; background: #F5F7F2; padding: 15px; border-radius: 6px; border-left: 4px solid #66BB6A; page-break-inside: avoid; }
            .section h3 { margin-top: 0; color: #2E7D32; border-bottom: 1px solid #E0E6ED; padding-bottom: 8px; font-size: 14px; margin-bottom: 10px; }
            .section p { margin: 0 0 5px 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; background: white; }
            th, td { border: 1px solid #E0E6ED; padding: 8px; text-align: left; font-size: 11px; }
            th { background-color: #2E7D32; color: white; font-weight: bold; }
            tr:nth-child(even) { background-color: #f9f9f9; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>🌿 AyurCare Personalized Diet Plan</h1>
            <p class="doctor-name">Dr. Vaishnavi Mishra</p>
            <p>Generated on: ${new Date().toLocaleString()}</p>
        </div>

        <div class="section">
            <h3>Ayurvedic Profile</h3>
            <p><strong>Dosha Targeted:</strong> ${doshaTitle.toUpperCase()}</p>
            <p><strong>Goal:</strong> ${friendlyGoalName}</p>
            <p><strong>Focus:</strong> ${plan.focus}</p>
        </div>

        <div class="section">
            <h3>Daily Meal Schedule</h3>
            <table>
                <tr><th style="width: 100px;">Time</th><th>Meal / Activity Directive</th></tr>
                <tr><td><strong>07:00 AM</strong></td><td>${plan.morning}</td></tr>
                <tr><td><strong>08:30 AM</strong></td><td>${plan.breakfast}</td></tr>
                <tr><td><strong>01:30 PM</strong></td><td>${plan.lunch}</td></tr>
                <tr><td><strong>04:30 PM</strong></td><td>${plan.snack}</td></tr>
                <tr><td><strong>07:30 PM</strong></td><td>${plan.dinner}</td></tr>
                <tr><td><strong>09:30 PM</strong></td><td>${plan.bedtime}</td></tr>
            </table>
            <p style="color: #e74c3c; margin-top: 15px;"><strong>🚫 Strictly Avoid:</strong> ${plan.avoid}</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; color: #7F8C8D; font-size: 10px;">
            <p>This report is generated automatically by the AyurCare Digital Assistant.</p>
        </div>
    </body>
    </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printHTML);
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
        printWindow.print();
    }, 500);
}

if(dietForm) {
    dietForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const dosha = document.getElementById('diet-dosha').value;
        const goal = document.getElementById('diet-goal').value;
        
        localStorage.setItem('ayurcare_diet_plan', JSON.stringify({ dosha, goal }));
        renderDietPlan(dosha, goal);
    });
}

// Load saved diet plan on application startup
document.addEventListener('DOMContentLoaded', () => {
    const savedPlan = localStorage.getItem('ayurcare_diet_plan');
    if (savedPlan) {
        const { dosha, goal } = JSON.parse(savedPlan);
        renderDietPlan(dosha, goal);
    }
});