const workoutForm = document.getElementById('workout-form');
const muscleGroupSelect = document.getElementById('muscle-group-select');
const exerciseSelect = document.getElementById('exercise-select');
const setsInput = document.getElementById('exercise-sets');
const repsInput = document.getElementById('exercise-reps');
const workoutContainer = document.getElementById('workout-container');
const clearAllBtn = document.getElementById('clear-all-btn');
const logCurrentBtn = document.getElementById('log-current-btn');
const historyContainer = document.getElementById('history-container');
const apiBroadcastCard = document.getElementById('api-broadcast-card');
const apiBroadcastText = document.getElementById('api-broadcast-text');
const logoutBtn = document.getElementById('logout-btn');

const activeUser = localStorage.getItem('currentUser') || null;
let workoutsArray = JSON.parse(localStorage.getItem(`workouts_${activeUser}`)) || [];
let workoutHistoryArray = JSON.parse(localStorage.getItem(`history_${activeUser}`)) || [];

function saveToStorage() {
    localStorage.setItem(`workouts_${activeUser}`, JSON.stringify(workoutsArray));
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
        Chest: [
            "Barbell Bench Press",
            "Incline Dumbbell Press",
            "Push-ups"
        ],
        Back: [
            "Deadlifts",
            "Lat Pulldowns",
            "Pull-ups"
        ],
        Legs: [
            "Barbell Squats",
            "Leg Press",
            "Walking Lunges"
        ],
        Arms: [
            "Bicep Curls",
            "Tricep Extensions",
            "Dips"
        ]
    };

    const movementsToLoad = exerciseDatabase[selectedGroup];

    if (movementsToLoad) {
        movementsToLoad.forEach(function(workoutName) {
            const exerciseOption = document.createElement('option');
            exerciseOption.value = workoutName;
            exerciseOption.textContent = workoutName;
            exerciseSelect.appendChild(exerciseOption);
        });
        
        exerciseSelect.disabled = false;
    }
});


function renderWorkouts() {
    workoutContainer.innerHTML = '';
    workoutsArray.forEach(workout => {
        const card = document.createElement('div');
        card.classList.add('workout-card');
        card.innerHTML = `
            <div class="workout-info"><strong>${workout.name}</strong><span>${workout.sets} sets × ${workout.reps} reps</span></div>
            <button class="delete-btn" onclick="deleteWorkout(${workout.id})">Delete</button>
        `;
        workoutContainer.appendChild(card);
    });
}

workoutForm.addEventListener('submit', function(e) {
    e.preventDefault();
    workoutsArray.push({ id: Date.now(), name: exerciseSelect.value, sets: setsInput.value, reps: repsInput.value });
    workoutForm.reset(); saveToStorage(); renderWorkouts();
});

function deleteWorkout(id) {
    workoutsArray = workoutsArray.filter(w => w.id !== id);
    saveToStorage(); renderWorkouts();
}

clearAllBtn.addEventListener('click', function() {
    if (confirm("Clear today's routine?")) { workoutsArray = []; saveToStorage(); renderWorkouts(); }
});


function renderHistory() {
    historyContainer.innerHTML = workoutHistoryArray.length === 0 ? '<p style="font-style:italic;text-align:center;">No history.</p>' : '';
    workoutHistoryArray.forEach(session => {
        const div = document.createElement('div');
        div.style.cssText = "background: var(--bg-primary); border: 1px solid var(--border-color); border-radius: 10px; padding: 12px; margin-bottom: 10px;";
        let listHTML = session.exercises.map(ex => `<li style="font-size:0.85rem;"><strong>${ex.name}</strong>: ${ex.sets}×${ex.reps}</li>`).join('');
        div.innerHTML = `<div style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--border-color);padding-bottom:6px;font-size:0.85rem;"><strong>📅 ${session.date}</strong></div><ul style="margin:5px 0 0 0;padding-left:16px;">${listHTML}</ul>`;
        historyContainer.appendChild(div);
    });
}

async function fetchLiveBroadcast() {
    if (!activeUser) return;
    await new Promise(r => setTimeout(r, 600));
    apiBroadcastText.textContent = `⚡ "Today's Coach Broadcast: Consistency beats intensity. Make every repetition count!"`;
    apiBroadcastCard.style.display = 'block';
}

if (activeUser) { renderWorkouts(); renderHistory(); fetchLiveBroadcast(); }

logoutBtn.addEventListener('click', function() {
    const confirmLogout = confirm("Are you sure you want to securely log out of your session?");
    if (!confirmLogout) return;
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
});