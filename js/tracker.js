/**
 * tracker.js
 * Handles saving and calculating daily health scores using LocalStorage.
 */

const trackerForm = document.getElementById('tracker-form');
const scoreCircle = document.querySelector('.score-circle');
const feedbackText = document.getElementById('tracker-feedback');

function calculateScore(water, sleep, digestion, stress, exercise) {
    let score = 0;
    
    // Max 100 points across 5 categories (20 pts each)
    
    // Water points
    if(water === 'high') score += 20;
    else if (water === 'medium') score += 10;
    else score += 0;
    
    // Sleep points
    if(sleep === 'high') score += 20;
    else if (sleep === 'medium') score += 10;
    else score += 0;

    // Digestion points
    if(digestion === 'good') score += 20;
    else if (digestion === 'fair') score += 10;
    else score += 0;

    // Stress points (Lower is better)
    if(stress === 'low') score += 20;
    else if (stress === 'medium') score += 10;
    else score += 0;

    // Exercise points
    if(exercise === 'yes') score += 20;
    else if (exercise === 'light') score += 10;
    else score += 0;

    return score;
}

function renderChart() {
    const logs = JSON.parse(localStorage.getItem('ayurcare_logs')) || [];
    const chartCard = document.getElementById('chart-card');
    const chartContainer = document.getElementById('tracker-chart');

    if (logs.length === 0) {
        if (chartCard) chartCard.classList.add('hidden');
        return;
    }

    if (chartCard) chartCard.classList.remove('hidden');
    if (chartContainer) chartContainer.innerHTML = '';

    // Get up to the last 30 logs
    const recentLogs = logs.slice(-30);

    recentLogs.forEach(log => {
        // Format the date to be shorter (e.g. 3/15 instead of 3/15/2026)
        const dateObj = new Date(log.date);
        const shortDate = !isNaN(dateObj) ? `${dateObj.getMonth() + 1}/${dateObj.getDate()}` : log.date;

        const barContainer = document.createElement('div');
        barContainer.className = 'chart-bar-container';
        
        barContainer.innerHTML = `
            <div class="chart-score">${log.score}</div>
            <div class="chart-bar" style="height: 0%" data-target-height="${log.score}%"></div>
            <div class="chart-label">${shortDate}</div>
        `;
        
        if (chartContainer) chartContainer.appendChild(barContainer);
    });
}

function renderHistoryList(filterText = '') {
    const logs = JSON.parse(localStorage.getItem('ayurcare_logs')) || [];
    const historyCard = document.getElementById('log-history-card');
    const historyList = document.getElementById('log-history-list');

    if (logs.length === 0) {
        if (historyCard) historyCard.classList.add('hidden');
        return;
    }

    if (historyCard) historyCard.classList.remove('hidden');
    if (historyList) historyList.innerHTML = '';

    let filteredLogs = logs;
    if (filterText) {
        const lowerFilter = filterText.toLowerCase();
        filteredLogs = logs.filter(log => 
            (log.datetime && log.datetime.toLowerCase().includes(lowerFilter)) ||
            (log.note && log.note.toLowerCase().includes(lowerFilter)) ||
            (log.score && log.score.toString().includes(lowerFilter))
        );
    }

    // Display the last 30 filtered logs in reverse chronological order (newest first)
    const recentLogs = [...filteredLogs].reverse().slice(0, 30);

    if (recentLogs.length === 0) {
        historyList.innerHTML = '<p style="text-align:center; color: var(--text-muted); padding: 10px;">No matching logs found.</p>';
        return;
    }

    recentLogs.forEach(log => {
        const noteHtml = log.note ? `<p class="log-note" style="margin-top: 5px;"><strong>Note:</strong> ${log.note}</p>` : '';
        
        const item = document.createElement('div');
        item.className = 'log-item';
        item.innerHTML = `
            <div class="log-item-header">
                <span class="log-date">${log.datetime}</span>
                <span class="log-score-badge">Score: ${log.score}</span>
            </div>
            ${noteHtml}
        `;
        historyList.appendChild(item);
    });
}

trackerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('track-name').value;
    const age = document.getElementById('track-age').value;
    const water = document.getElementById('track-water').value;
    const sleep = document.getElementById('track-sleep').value;
    const digestion = document.getElementById('track-digestion').value;
    const stress = document.getElementById('track-stress').value;
    const exercise = document.getElementById('track-exercise').value;
    const note = document.getElementById('track-note').value;
    
    const todayScore = calculateScore(water, sleep, digestion, stress, exercise);
    
    // Save patient profile data
    localStorage.setItem('ayurcare_profile', JSON.stringify({ name, age }));

    // Save to LocalStorage as a new entry with Date & Time
    const todayStr = new Date().toLocaleDateString();
    const datetimeStr = new Date().toLocaleString(); // Contains exact time
    const logEntry = { id: Date.now(), date: todayStr, datetime: datetimeStr, score: todayScore, note: note };
    
    let logs = JSON.parse(localStorage.getItem('ayurcare_logs')) || [];
    logs.push(logEntry);
    
    localStorage.setItem('ayurcare_logs', JSON.stringify(logs));
    
    // Update UI
    scoreCircle.textContent = todayScore;
    
    if (todayScore >= 80) {
        feedbackText.textContent = "Excellent work! Your Doshas are well balanced today.";
    } else {
        feedbackText.textContent = "Try to improve your hydration and sleep routines to balance your health.";
    }
    
    // Reset note field
    document.getElementById('track-note').value = '';
    
    // Reset search
    const searchInput = document.getElementById('journal-search');
    if (searchInput) searchInput.value = '';

    // Re-render components
    renderChart();
    renderHistoryList();
    setTimeout(animateBars, 100);
});

function animateBars() {
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach(bar => {
        bar.style.height = bar.getAttribute('data-target-height');
    });
}

// Initialize Tracker View on Load
document.addEventListener('DOMContentLoaded', () => {
    renderChart();
    renderHistoryList();
    setTimeout(animateBars, 100);
    
    // Pre-fill profile data on load
    const savedProfile = JSON.parse(localStorage.getItem('ayurcare_profile'));
    if (savedProfile) {
        if (document.getElementById('track-name')) document.getElementById('track-name').value = savedProfile.name;
        if (document.getElementById('track-age')) document.getElementById('track-age').value = savedProfile.age;
    }
    
    // Display most recent score if logged
    const logs = JSON.parse(localStorage.getItem('ayurcare_logs')) || [];
    
    if(logs.length > 0) {
        const mostRecentLog = logs[logs.length - 1];
        scoreCircle.textContent = mostRecentLog.score;
        feedbackText.textContent = "Your latest log has been recorded!";
    }
});

// Search functionality for Health Journal
const journalSearch = document.getElementById('journal-search');
if (journalSearch) {
    journalSearch.addEventListener('input', (e) => {
        renderHistoryList(e.target.value);
    });
}

// Global Reset Functionality
const resetBtn = document.getElementById('reset-btn');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (confirm("⚠️ Are you sure you want to permanently delete all your health tracking data?")) {
            localStorage.removeItem('ayurcare_logs');
            renderChart();
            renderHistoryList();
            scoreCircle.textContent = "--";
            feedbackText.textContent = "Tracking data has been reset.";
            alert("All tracking data cleared.");
        }
    });
}

// Global Export Functionality (PDF Medical Report)
const exportBtn = document.getElementById('export-btn');
if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        const logs = JSON.parse(localStorage.getItem('ayurcare_logs')) || [];
        if (logs.length === 0) {
            alert("No tracking data available to generate a report!");
            return;
        }

        // Gather Data
        const profile = JSON.parse(localStorage.getItem('ayurcare_profile')) || { name: 'Not Provided', age: 'N/A' };
        const doshaResult = JSON.parse(localStorage.getItem('ayurcare_dosha_result'));
        const dietPlan = JSON.parse(localStorage.getItem('ayurcare_diet_plan'));

        let doshaHtml = doshaResult ? `<p><strong>Dominant Dosha:</strong> ${doshaResult.dominantDosha.toUpperCase()}</p>` : '<p>Dosha Test Not Completed.</p>';
        
        let dietHtml = '<p>Diet Plan Not Generated.</p>';
        
        const goalDisplayNames = {
            'immunity': 'Boost Immunity',
            'digestion': 'Improve Digestion',
            'weight': 'Weight Management'
        };
        
        if (dietPlan && typeof dietDatabase !== 'undefined') {
            const planDetails = dietDatabase[dietPlan.dosha][dietPlan.goal];
            const friendlyGoalName = goalDisplayNames[dietPlan.goal] || dietPlan.goal.toUpperCase();
            dietHtml = `
                <p><strong>Goal:</strong> ${friendlyGoalName} | <strong>Dosha Targeted:</strong> ${dietPlan.dosha.toUpperCase()}</p>
                <p><strong>Focus:</strong> ${planDetails.focus}</p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 10px; background: white;">
                    <tr><th style="background-color: #E0E6ED; color: #2C3E50; padding: 8px; border: 1px solid #ccc; text-align: left; width: 100px;">Time</th><th style="background-color: #E0E6ED; color: #2C3E50; padding: 8px; border: 1px solid #ccc; text-align: left;">Meal / Activity Directive</th></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ccc; white-space: nowrap;"><strong>07:00 AM</strong></td><td style="padding: 8px; border: 1px solid #ccc;">${planDetails.morning}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ccc; white-space: nowrap;"><strong>08:30 AM</strong></td><td style="padding: 8px; border: 1px solid #ccc;">${planDetails.breakfast}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ccc; white-space: nowrap;"><strong>01:30 PM</strong></td><td style="padding: 8px; border: 1px solid #ccc;">${planDetails.lunch}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ccc; white-space: nowrap;"><strong>04:30 PM</strong></td><td style="padding: 8px; border: 1px solid #ccc;">${planDetails.snack}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ccc; white-space: nowrap;"><strong>07:30 PM</strong></td><td style="padding: 8px; border: 1px solid #ccc;">${planDetails.dinner}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ccc; white-space: nowrap;"><strong>09:30 PM</strong></td><td style="padding: 8px; border: 1px solid #ccc;">${planDetails.bedtime}</td></tr>
                </table>
                <p style="color: #e74c3c; margin-top: 10px;"><strong>Strictly Avoid:</strong> ${planDetails.avoid}</p>
            `;
        } else if (dietPlan) {
            const friendlyGoalName = goalDisplayNames[dietPlan.goal] || dietPlan.goal.toUpperCase();
            dietHtml = `<p><strong>Current Diet Goal:</strong> ${friendlyGoalName}</p>`;
        }

        let rows = logs.map(log => `
            <tr>
                <td>${log.date}</td>
                <td>${log.datetime.split(',')[1] || ''}</td>
                <td><strong>${log.score} / 100</strong></td>
                <td>${log.note || '-'}</td>
            </tr>
        `).join('');

        // Generate Printable HTML Report
        const reportHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>AyurCare Medical Report</title>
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
                <h1>🌿 AyurCare Medical & Wellness Report</h1>
                <p class="doctor-name">Dr. Vaishnavi Mishra</p>
                <p>Generated on: ${new Date().toLocaleString()}</p>
            </div>

            <div class="section">
                <h3>Patient Details</h3>
                <p><strong>Name:</strong> ${profile.name}</p>
                <p><strong>Age:</strong> ${profile.age}</p>
            </div>

            <div class="section">
                <h3>Ayurvedic Profile</h3>
                ${doshaHtml}
                ${dietHtml}
            </div>

            <div class="section">
                <h3>Health Tracking History</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Wellness Score</th>
                            <th>Observations / Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows}
                    </tbody>
                </table>
            </div>
            
            <div style="text-align: center; margin-top: 30px; color: #7F8C8D; font-size: 10px;">
                <p>This report is generated automatically by the AyurCare Digital Assistant.</p>
            </div>
        </body>
        </html>
        `;

        // Open in new window and trigger print
        const printWindow = window.open('', '_blank');
        printWindow.document.write(reportHTML);
        printWindow.document.close();
        printWindow.focus();
        
        // Allow styles to apply before triggering print dialog
        setTimeout(() => {
            printWindow.print();
        }, 500);
    });
}