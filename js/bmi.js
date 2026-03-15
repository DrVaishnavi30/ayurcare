/**
 * bmi.js
 * Handles the calculation and logic for the interactive BMI Calculator on the Home View.
 */

document.addEventListener('DOMContentLoaded', () => {
    const bmiForm = document.getElementById('bmi-form');
    const bmiResult = document.getElementById('bmi-result');
    const bmiValue = document.getElementById('bmi-value');
    const bmiCategory = document.getElementById('bmi-category');

    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const heightCm = parseFloat(document.getElementById('bmi-height').value);
            const weightKg = parseFloat(document.getElementById('bmi-weight').value);
            
            if (heightCm > 0 && weightKg > 0) {
                // BMI Formula: weight (kg) / [height (m)]^2
                const heightM = heightCm / 100;
                const bmi = (weightKg / (heightM * heightM)).toFixed(1);
                
                bmiValue.textContent = bmi;
                
                // Determine category and UI color
                if (bmi < 18.5) {
                    bmiCategory.innerHTML = `<span style="color: #3498db;">Underweight</span> (Consider nourishing Vata foods)`;
                } else if (bmi >= 18.5 && bmi <= 24.9) {
                    bmiCategory.innerHTML = `<span style="color: #2E7D32;">Normal weight</span> (Great balance!)`;
                } else {
                    bmiCategory.innerHTML = `<span style="color: #e74c3c;">Overweight / Obese</span> (Consider balancing Kapha)`;
                }
                
                bmiResult.classList.remove('hidden');
            }
        });
    }
});