let currentUser = localStorage.getItem('currentUser') || null;
if (!currentUser) {
    window.location.href = 'login.html';
}

const workoutForm = document.getElementById('workout-form');
const muscleGroupSelect = document.getElementById('muscle-group-select');
const exerciseSelect = document.getElementById('exercise-select');
const setsInput = document.getElementById('exercise-sets');
const repsInput = document.getElementById('exercise-reps');
const workoutContainer = document.getElementById('workout-container');
const clearAllBtn = document.getElementById('clear-all-btn');
const logoutBtn = document.getElementById('logout-btn');

const timerDisplay = document.getElementById('timer-display');
const startTimerBtn = document.getElementById('start-timer-btn');
const resetTimerBtn = document.getElementById('reset-timer-btn');

const themeToggleBtn = document.getElementById('theme-toggle-btn');
const apiBroadcastCard = document.getElementById('api-broadcast-card');
const apiBroadcastText = document.getElementById('api-broadcast-text');

const logCurrentBtn = document.getElementById('log-current-btn');
const historyContainer = document.getElementById('history-container');

let workoutsArray = JSON.parse(localStorage.getItem(`workouts_${currentUser}`)) || [];
let workoutHistoryArray = JSON.parse(localStorage.getItem(`history_${currentUser}`)) || [];
let timerInterval = null; 
let secondsLeft = 90;

function renderWorkouts() {
    workoutContainer.innerHTML = '';
    workoutsArray.forEach(function(workout) {
        const workoutCard = document.createElement('div');
        workoutCard.classList.add('workout-card');
        workoutCard.innerHTML = `
            <div class="workout-info">
                <strong>${workout.name}</strong>
                <span>${workout.sets} sets × ${workout.reps} reps</span>
            </div>
            <button class="delete-btn" onclick="deleteWorkout(${workout.id})">Delete</button>
        `;
        workoutContainer.appendChild(workoutCard);
    });
}

function renderHistory() {
    historyContainer.innerHTML = '';
    if (workoutHistoryArray.length === 0) {
        historyContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem; font-style: italic; text-align: center; margin: 10px 0;">No saved sessions.</p>`;
        return;
    }
    workoutHistoryArray.forEach(function(session) {
        const sessionWrapper = document.createElement('div');
        sessionWrapper.style.cssText = "background: var(--bg-primary); border: 1px solid var(--border-color); border-radius: 10px; padding: 12px; margin-bottom: 10px;";
        let exercisesHTML = '';
        session.exercises.forEach(function(ex) {
            exercisesHTML += `<li style="font-size: 0.85rem; margin-top: 4px;"><strong>${ex.name}</strong>: ${ex.sets} sets × ${ex.reps} reps</li>`;
        });
        sessionWrapper.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed var(--border-color); padding-bottom: 6px; margin-bottom: 6px;">
                <span style="font-weight: bold; font-size: 0.85rem; color: var(--accent-blue);">📅 ${session.date}</span>
                <span style="font-size: 0.75rem; background: var(--border-color); padding: 2px 6px; border-radius: 4px;">${session.exercises.length} Items</span>
            </div>
            <ul style="margin: 0; padding-left: 16px;">${exercisesHTML}</ul>
        `;
        historyContainer.appendChild(sessionWrapper);
    });
}

workoutForm.addEventListener('submit', function(e) {
    e.preventDefault();
    workoutsArray.push({ id: Date.now(), name: exerciseSelect.value, sets: setsInput.value, reps: repsInput.value });
    workoutForm.reset();
    saveAndRender();
});

window.deleteWorkout = function(id) {
    workoutsArray = workoutsArray.filter(w => w.id !== id);
    saveAndRender();
};

clearAllBtn.addEventListener('click', function() {
    if (confirm("Clear active list?")) { workoutsArray = []; saveAndRender(); }
});

logCurrentBtn.addEventListener('click', function() {
    if (workoutsArray.length === 0) return alert("Routines are empty!");
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    workoutHistoryArray.unshift({ id: Date.now(), date: today, exercises: [...workoutsArray] });
    localStorage.setItem(`history_${currentUser}`, JSON.stringify(workoutHistoryArray));
    workoutsArray = [];
    saveAndRender();
    renderHistory();
});

function saveAndRender() {
    localStorage.setItem(`workouts_${currentUser}`, JSON.stringify(workoutsArray));
    renderWorkouts();
}

muscleGroupSelect.addEventListener('change', function() {
    const selectedGroup = muscleGroupSelect.value;
    exerciseSelect.innerHTML = '<option value="">-- Select Exercise --</option>';
    if (!selectedGroup) { exerciseSelect.disabled = true; return; }
    
    const db = {
        chest: ["Barbell Bench Press", "Incline Dumbbell Press", "Push-ups"],
        back: ["Deadlifts", "Lat Pulldowns", "Pull-ups"],
        legs: ["Barbell Squats", "Leg Press", "Walking Lunges"],
        arms: ["Bicep Curls", "Tricep Extensions", "Dips"]
    };
    
    db[selectedGroup].forEach(name => {
        const opt = document.createElement('option'); opt.value = name; opt.textContent = name;
        exerciseSelect.appendChild(opt);
    });
    exerciseSelect.disabled = false;
});

function updateTimerDisplay() {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const s = String(secondsLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
}

startTimerBtn.addEventListener('click', function() {
    if (timerInterval !== null) return;
    timerInterval = setInterval(() => {
        secondsLeft--; updateTimerDisplay();
        if (secondsLeft <= 0) { clearInterval(timerInterval); timerInterval = null; alert("⏰ Rest over!"); secondsLeft = 90; updateTimerDisplay(); }
    }, 1000);
});

resetTimerBtn.addEventListener('click', function() { clearInterval(timerInterval); timerInterval = null; secondsLeft = 90; updateTimerDisplay(); });
async function fetchLiveBroadcast() {
    await new Promise(r => setTimeout(r, 600));
    apiBroadcastText.textContent = `⚡ "Today's Coach Broadcast: Consistency beats intensity. Make every rep count!"`;
    apiBroadcastCard.style.display = 'block';
}

logoutBtn.addEventListener('click', function() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
});

const savedTheme = localStorage.getItem('appTheme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggleBtn.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('appTheme', nextTheme);
});

renderWorkouts();
renderHistory();
fetchLiveBroadcast();

logoutBtn.addEventListener('click', function() {
    const confirmLogout = confirm("Are you sure you want to securely log out of your session?");
    if (!confirmLogout) return;

    localStorage.removeItem('currentUser');

    window.location.reload(); 
});