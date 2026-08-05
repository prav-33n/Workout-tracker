const muscleGroupSelect = document.getElementById('muscle-group-select');
const exerciseSelect = document.getElementById('exercise-select');
const workoutForm = document.getElementById('workout-form');
const workoutContainer = document.getElementById('workout-container');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const logoutBtn = document.getElementById('logout-btn');
const logCurrentBtn = document.getElementById('log-current-btn');
const historyContainer = document.getElementById('history-container');
const apiBroadcastCard = document.getElementById('api-broadcast-card');
const apiBroadcastText = document.getElementById('api-broadcast-text');
const clearAllBtn = document.getElementById('clear-all-btn');
const welcomeBanner = document.getElementById('welcome-banner');

let currentUser = localStorage.getItem('currentUser') || null;
let workoutsArray = JSON.parse(localStorage.getItem(`workouts_${currentUser}`)) || [];
let workoutHistoryArray = JSON.parse(localStorage.getItem(`history_${currentUser}`)) || [];

if (currentUser) {
    welcomeBanner.textContent = `🏋️ ${currentUser.split('@')[0]}'s Tracker`;
}

muscleGroupSelect.addEventListener('change', function() {
    const selectedGroup = muscleGroupSelect.value;
    exerciseSelect.innerHTML = '<option value="">-- Select Exercise --</option>';
    
    if (!selectedGroup) {
        exerciseSelect.disabled = true;
        exerciseSelect.innerHTML = '<option value="">-- Choose Muscle Group First --</option>';
        return;
    }

    const exerciseDatabase = {
        chest: ["Barbell Bench Press", "Incline Dumbbell Press", "Push-ups"],
        back: ["Deadlifts", "Lat Pulldowns", "Pull-ups"],
        legs: ["Barbell Squats", "Leg Press", "Walking Lunges"],
        arms: ["Bicep Curls", "Tricep Extensions", "Dips"]
    };

    const movementsToLoad = exerciseDatabase[selectedGroup];
    if (movementsToLoad) {
        movementsToLoad.forEach(name => {
            const opt = document.createElement('option');
            opt.value = name;
            opt.textContent = name;
            exerciseSelect.appendChild(opt);
        });
        exerciseSelect.disabled = false;
    }
});

workoutForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!exerciseSelect.value) {
        alert("Please pick an exercise!");
        return;
    }
    const newWorkout = {
        id: Date.now(),
        category: muscleGroupSelect.value,
        name: exerciseSelect.value,
        sets: document.getElementById('exercise-sets').value,
        reps: document.getElementById('exercise-reps').value
    };
    workoutsArray.push(newWorkout);
    saveToStorage();
    renderWorkouts();
    workoutForm.reset();
    exerciseSelect.disabled = true;
    exerciseSelect.innerHTML = '<option value="">-- Choose Muscle Group First --</option>';
});

function renderWorkouts() {
    workoutContainer.innerHTML = '';
    if (workoutsArray.length === 0) {
        workoutContainer.innerHTML = '<p style="text-align:center; color:var(--text-muted); font-style:italic;">No active exercises in today\'s routine.</p>';
        return;
    }
    workoutsArray.forEach((workout, i) => {
        const card = document.createElement('div');
        card.className = 'workout-card';
        card.innerHTML = `
            <div class="workout-info">
                <strong>${workout.name}</strong>
                <span>${workout.sets} sets × ${workout.reps} reps (${workout.category})</span>
            </div>
            <button type="button" class="delete-btn" style="width:auto; padding:6px 10px; background-color:#fee2e2; color:#ef4444; font-size:0.8rem;" onclick="deleteWorkout(${i})">❌ Delete</button>
        `;
        workoutContainer.appendChild(card);
    });
}

window.deleteWorkout = function(index) {
    workoutsArray.splice(index, 1);
    saveToStorage();
    renderWorkouts();
};

function saveToStorage() {
    localStorage.setItem(`workouts_${currentUser}`, JSON.stringify(workoutsArray));
}

const timerDisplay = document.getElementById('timer-display');
const startTimerBtn = document.getElementById('start-timer-btn');
const resetTimerBtn = document.getElementById('reset-timer-btn');
let timerInterval = null;
let timeRemaining = 90;

startTimerBtn.addEventListener('click', function() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        timeRemaining--;
        let mins = Math.floor(timeRemaining / 60).toString().padStart(2, '0');
        let secs = (timeRemaining % 60).toString().padStart(2, '0');
        timerDisplay.textContent = `${mins}:${secs}`;
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("⏰ Rest interval finished! Get back to lifting!");
            timeRemaining = 90;
            timerDisplay.textContent = "01:30";
        }
    }, 1000);
});

resetTimerBtn.addEventListener('click', function() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeRemaining = 90;
    timerDisplay.textContent = "01:30";
});

clearAllBtn.addEventListener('click', function() {
    if (confirm("Clear all exercises for today?")) {
        workoutsArray = [];
        saveToStorage();
        renderWorkouts();
    }
});

logCurrentBtn.addEventListener('click', function() {
    if (workoutsArray.length === 0) {
        alert("Routine is empty!");
        return;
    }
    const session = {
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        exercises: [...workoutsArray]
    };
    workoutHistoryArray.unshift(session);
    localStorage.setItem(`history_${currentUser}`, JSON.stringify(workoutHistoryArray));
    workoutsArray = [];
    saveToStorage();
    renderWorkouts();
    renderHistory();
});

function renderHistory() {
    historyContainer.innerHTML = '';
    if (workoutHistoryArray.length === 0) {
        historyContainer.innerHTML = '<p style="text-align:center; color:var(--text-muted); font-style:italic;">No saved entries.</p>';
        return;
    }
    workoutHistoryArray.forEach(session => {
        const div = document.createElement('div');
        div.style.cssText = "background:var(--bg-primary); border:1px solid var(--border-color); border-radius:10px; padding:12px; margin-bottom:10px;";
        let innerList = '';
        session.exercises.forEach(ex => {
            innerList += `<li style="font-size:0.85rem; margin-top:4px;"><strong>${ex.name}</strong>: ${ex.sets}×${ex.reps}</li>`;
        });
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; border-bottom:1px dashed var(--border-color); padding-bottom:4px; font-size:0.85rem; font-weight:bold; color:var(--accent-blue);">
                <span>📅 ${session.date}</span>
                <span>${session.exercises.length} Items</span>
            </div>
            <ul style="margin:6px 0 0 0; padding-left:16px;">${innerList}</ul>
        `;
        historyContainer.appendChild(div);
    });
}


async function fetchLiveBroadcast() {
    if (!currentUser) return;
    await new Promise(r => setTimeout(r, 600));
    apiBroadcastText.textContent = `⚡ "Today's Coach Broadcast: Consistency beats intensity. Make every single repetition count today!"`;
    apiBroadcastCard.style.display = 'block';
}

themeToggleBtn.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
});

logoutBtn.addEventListener('click', function() {
    if (confirm("Log out of session?")) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
});

if (currentUser) {
    renderWorkouts();
    renderHistory();
    fetchLiveBroadcast();
}