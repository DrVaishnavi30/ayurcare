// --- 1. EXPANDED DATASET ---
// An expanded and structured question set for more accurate results.
const doshaQuestions = [
    // Physical Frame
    { question: "What best describes your body frame?", options: [ { text: "Thin, light, and slender", dosha: "vata" }, { text: "Medium and muscular", dosha: "pitta" }, { text: "Large, broad, and solid", dosha: "kapha" } ] },
    { question: "How would you describe your body weight?", options: [ { text: "Low, I have trouble gaining weight", dosha: "vata" }, { text: "Moderate, I can gain or lose easily", dosha: "pitta" }, { text: "Heavy, I gain weight easily", dosha: "kapha" } ] },
    { question: "What is your skin type?", options: [ { text: "Dry, thin, and cool to the touch", dosha: "vata" }, { text: "Oily, sensitive, and warm", dosha: "pitta" }, { text: "Thick, cool, and smooth", dosha: "kapha" } ] },
    { question: "Describe your hair.", options: [ { text: "Dry, thin, or frizzy", dosha: "vata" }, { text: "Fine, oily, may gray early", dosha: "pitta" }, { text: "Thick, oily, and wavy", dosha: "kapha" } ] },
    { question: "How are your eyes?", options: [ { text: "Small and active", dosha: "vata" }, { text: "Sharp, penetrating, and medium-sized", dosha: "pitta" }, { text: "Large, calm, and attractive", dosha: "kapha" } ] },
    
    // Digestion & Metabolism
    { question: "What is your typical appetite?", options: [ { text: "Irregular, I forget to eat sometimes", dosha: "vata" }, { text: "Strong, I get irritable if I miss a meal", dosha: "pitta" }, { text: "Slow but steady, I can skip meals easily", dosha: "kapha" } ] },
    { question: "How is your digestion?", options: [ { text: "Variable, often gassy or bloated", dosha: "vata" }, { text: "Fast, sometimes causing acidity", dosha: "pitta" }, { text: "Slow and heavy after eating", dosha: "kapha" } ] },
    { question: "What are your bowel movements like?", options: [ { text: "Dry, hard, and infrequent", dosha: "vata" }, { text: "Loose and frequent", dosha: "pitta" }, { text: "Thick, heavy, and slow", dosha: "kapha" } ] },
    
    // Energy & Sleep
    { question: "How is your energy level?", options: [ { text: "Comes in bursts, variable", dosha: "vata" }, { text: "High and focused", dosha: "pitta" }, { text: "Steady and enduring", dosha: "kapha" } ] },
    { question: "Describe your sleep pattern.", options: [ { text: "Light, interrupted, and I wake easily", dosha: "vata" }, { text: "Sound, but I can feel hot", dosha: "pitta" }, { text: "Deep, long, and I love to sleep", dosha: "kapha" } ] },
    { question: "How do you handle physical activity?", options: [ { text: "I enjoy fast, active movement like running", dosha: "vata" }, { text: "I am competitive and enjoy a challenge", dosha: "pitta" }, { text: "I prefer slow, steady exercise like walking", dosha: "kapha" } ] },
    
    // Mind & Emotions
    { question: "How do you learn new things?", options: [ { text: "Quickly, but I also forget quickly", dosha: "vata" }, { text: "I grasp concepts sharply and accurately", dosha: "pitta" }, { text: "Slowly, but my memory is excellent", dosha: "kapha" } ] },
    { question: "What is your natural mood?", options: [ { text: "Enthusiastic and imaginative", dosha: "vata" }, { text: "Intelligent and driven", dosha: "pitta" }, { text: "Calm, loving, and content", dosha: "kapha" } ] },
    { question: "How do you react to stress?", options: [ { text: "I become anxious and worried", dosha: "vata" }, { text: "I become irritable and angry", dosha: "pitta" }, { text: "I withdraw and can feel sluggish", dosha: "kapha" } ] },
    { question: "How is your memory?", options: [ { text: "Good short-term, poor long-term", dosha: "vata" }, { text: "Sharp and clear", dosha: "pitta" }, { text: "Excellent long-term memory", dosha: "kapha" } ] },
    
    // Climate & Preferences
    { question: "How do you feel in hot weather?", options: [ { text: "I enjoy it, it balances my cold nature", dosha: "vata" }, { text: "I dislike it and get tired easily", dosha: "pitta" }, { text: "I am fairly comfortable", dosha: "kapha" } ] },
    { question: "How do you feel in cold, damp weather?", options: [ { text: "I dislike it intensely", dosha: "vata" }, { text: "I find it refreshing", dosha: "pitta" }, { text: "I feel heavy and congested", dosha: "kapha" } ] },
    { question: "What kind of dreams do you have?", options: [ { text: "Active, flying, or anxious dreams", dosha: "vata" }, { text: "Fiery, intense, or problem-solving dreams", dosha: "pitta" }, { text: "Calm, watery, or romantic dreams", dosha: "kapha" } ] },
    { question: "How is your speech?", options: [ { text: "Fast and I talk a lot", dosha: "vata" }, { text: "Sharp, clear, and convincing", dosha: "pitta" }, { text: "Slow, melodic, and calm", dosha: "kapha" } ] },
    { question: "How do you manage money?", options: [ { text: "I spend it quickly and impulsively", dosha: "vata" }, { text: "I spend on specific, high-quality items", dosha: "pitta" }, { text: "I am good at saving money", dosha: "kapha" } ] },
    
    // Adding 5 more to reach 25
    { question: "What is the texture of your pulse?", options: [ { text: "Thin, fast, like a snake (difficult to find)", dosha: "vata" }, { text: "Strong, prominent, like a frog jumping", dosha: "pitta" }, { text: "Slow, broad, like a swan gliding", dosha: "kapha" } ] },
    { question: "How are your joints?", options: [ { text: "Tend to be cracking and popping", dosha: "vata" }, { text: "Flexible and stable", dosha: "pitta" }, { text: "Large, strong, and well-lubricated", dosha: "kapha" } ] },
    { question: "What is your emotional tendency?", options: [ { text: "Fear and anxiety", dosha: "vata" }, { text: "Anger and judgment", dosha: "pitta" }, { text: "Attachment and possessiveness", dosha: "kapha" } ] },
    { question: "How do you walk?", options: [ { text: "Quickly and with a light step", dosha: "vata" }, { text: "With a determined, purposeful stride", dosha: "pitta" }, { text: "Slowly and with a steady gait", dosha: "kapha" } ] },
    { question: "What are your food cravings?", options: [ { text: "I crave sweet, sour, and salty foods", dosha: "vata" }, { text: "I crave sweet, bitter, and astringent foods", dosha: "pitta" }, { text: "I crave pungent, bitter, and astringent foods", dosha: "kapha" } ] },
];

const doshaInfo = {
    vata: { title: "Vata", description: "Characterized by the elements of space and air. You are likely creative, energetic, and a quick learner." },
    pitta: { title: "Pitta", description: "Characterized by the elements of fire and water. You are likely intelligent, driven, and a strong leader." },
    kapha: { title: "Kapha", description: "Characterized by the elements of earth and water. You are likely calm, loving, and have strong stamina." }
};

// --- 2. STATE MANAGEMENT ---
let currentQuestionIndex = 0;
let userAnswers = [];

// --- 3. DOM ELEMENT REFERENCES ---
const quizContainer = document.getElementById('quiz-question-container');
const resultContainer = document.getElementById('quiz-result-container');
const progressBarFill = document.getElementById('progress-fill');
const doshaView = document.getElementById('dosha-view'); // Reference to the view itself

// --- 4. CORE LOGIC ---

function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    resultContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    // Reset progress bar visually
    progressBarFill.style.transition = 'none'; // Disable transition for reset
    progressBarFill.style.width = '0%';
    // A small timeout to re-enable transition after the reset is rendered
    setTimeout(() => {
        progressBarFill.style.transition = 'width 0.4s ease';
    }, 50);
    renderQuestion();
}

function renderQuestion() {
    if (currentQuestionIndex < doshaQuestions.length) {
        const questionData = doshaQuestions[currentQuestionIndex];
        let optionsHTML = questionData.options.map(option => 
            `<div class="quiz-option" onclick="selectAnswer('${option.dosha}')">${option.text}</div>`
        ).join('');

        quizContainer.innerHTML = `
            <h3>Question ${currentQuestionIndex + 1}/${doshaQuestions.length}</h3>
            <p class="question-text">${questionData.question}</p>
            <div class="options-container">${optionsHTML}</div>
        `;
        updateProgressBar();
    } else {
        calculateAndShowResults();
    }
}

function updateProgressBar() {
    const progressPercent = (currentQuestionIndex / doshaQuestions.length) * 100;
    progressBarFill.style.width = `${progressPercent}%`;
}

// Make functions globally accessible from onclick attributes
window.selectAnswer = function(dosha) {
    userAnswers.push(dosha);
    currentQuestionIndex++;
    renderQuestion();
}

function calculateAndShowResults() {
    let scores = { vata: 0, pitta: 0, kapha: 0 };
    userAnswers.forEach(answer => {
        scores[answer]++;
    });

    const total = userAnswers.length;
    if (total === 0) return; // Avoid division by zero if quiz finishes unexpectedly

    const percentages = {
        vata: Math.round((scores.vata / total) * 100),
        pitta: Math.round((scores.pitta / total) * 100),
        kapha: Math.round((scores.kapha / total) * 100)
    };

    // Correct for rounding errors to ensure total is 100%
    let percentageSum = percentages.vata + percentages.pitta + percentages.kapha;
    if (percentageSum !== 100) {
        let diff = 100 - percentageSum;
        let maxDosha = Object.keys(percentages).reduce((a, b) => percentages[a] > percentages[b] ? a : b);
        percentages[maxDosha] += diff;
    }

    const dominantDosha = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    
    // Save results to localStorage so they persist on reload
    localStorage.setItem('ayurcare_dosha_result', JSON.stringify({ dominantDosha, percentages }));

    renderResults(dominantDosha, percentages);
}

function renderResults(dominantDosha, percentages) {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    document.getElementById('result-title').innerText = `Your Primary Dosha is ${doshaInfo[dominantDosha].title}!`;
    document.getElementById('result-description').innerText = doshaInfo[dominantDosha].description;

    document.getElementById('vata-percent').innerText = `${percentages.vata}%`;
    document.getElementById('pitta-percent').innerText = `${percentages.pitta}%`;
    document.getElementById('kapha-percent').innerText = `${percentages.kapha}%`;

    // Reset widths to 0 before animating
    document.getElementById('vata-fill').style.width = `0%`;
    document.getElementById('pitta-fill').style.width = `0%`;
    document.getElementById('kapha-fill').style.width = `0%`;

    setTimeout(() => {
        document.getElementById('vata-fill').style.width = `${percentages.vata}%`;
        document.getElementById('pitta-fill').style.width = `${percentages.pitta}%`;
        document.getElementById('kapha-fill').style.width = `${percentages.kapha}%`;
    }, 100);
}

window.restartQuiz = function() {
    // Clear saved results when explicitly retaking the quiz
    localStorage.removeItem('ayurcare_dosha_result');
    startQuiz();
}

// --- 5. INITIALIZATION FOR SPA ---
// Function to check for saved results or start fresh
function initDoshaView() {
    const saved = localStorage.getItem('ayurcare_dosha_result');
    if (saved) {
        const data = JSON.parse(saved);
        renderResults(data.dominantDosha, data.percentages);
    } else {
        startQuiz();
    }
}

// Use a MutationObserver to detect when the 'dosha-view' becomes active.
const observer = new MutationObserver((mutationsList, observer) => {
    for (const mutation of mutationsList) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            const targetElement = mutation.target;
            // When the view becomes active, check storage or start the quiz.
            if (targetElement.classList.contains('active')) {
                initDoshaView();
            }
        }
    }
});

// Start observing the 'dosha-view' element for attribute changes.
if (doshaView) {
    observer.observe(doshaView, { attributes: true });
}

// Also, run it once on load in case the page loads directly on the quiz view
document.addEventListener('DOMContentLoaded', () => {
    if (doshaView && doshaView.classList.contains('active')) {
        initDoshaView();
    }
});