const authOverlay = document.getElementById('auth-overlay');
const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authSubmitBtn = document.getElementById('auth-submit-btn');
const authToggleMode = document.getElementById('auth-toggle-mode');
const workoutForm = document.getElementById('workout-form');
const muscleGroupSelect = document.getElementById('muscle-group-select');
const exerciseSelect = document.getElementById('exercise-select');
const setsInput = document.getElementById('exercise-sets');
const repsInput = document.getElementById('exercise-reps');
const workoutContainer = document.getElementById('workout-container');
const timerDisplay = document.getElementById('timer-display');
const startTimerBtn = document.getElementById('start-timer-btn');
const resetTimerBtn = document.getElementById('reset-timer-btn');
const totalVolumeDisplay =document.getElementById('total-volume-display');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const clearAllBtn = document.getElementById('clear-all-btn');
const apiBroadcastCard = document.getElementById('api-broadcast-card');
const apiBroadcastText = document.getElementById('api-broadcast-text');
const logCurrentBtn = document.getElementById('log-current-btn');
const historyContainer = document.getElementById('history-container');

let workoutHistoryArray = JSON.parse(localStorage.getItem(`history_${currentUser}`)) || [];

let authMode = 'login'; 
let currentUser = localStorage.getItem('currentUser') || null;
let maxRestSeconds = 90;
let timerInterval = null; 
let secondsLeft = 90;

let workoutsArray = JSON.parse(localStorage.getItem('myWorkouts')) || [];

muscleGroupSelect.addEventListener('change', function() {
    const selectedCategory = muscleGroupSelect.value;

    exerciseSelect.innerHTML = '<option value="">-- Select Exercise --</option>';

    if (selectedCategory === "") {
        exerciseSelect.disabled = true;
        return; 
    }

    const exercises = exerciseLibrary[selectedCategory];

    exercises.forEach(function(exercise) {
        const optionTag = document.createElement('option');
        optionTag.value = exercise;
        optionTag.textContent = exercise;
        exerciseSelect.appendChild(optionTag);
    });

    exerciseSelect.disabled = false;
});
workoutForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const exerciseName = exerciseSelect.value;
    const exerciseSets = setsInput.value;
    const exerciseReps = repsInput.value;

    const newWorkout = {
        id: Date.now(),
        name: exerciseName,
        sets: exerciseSets,
        reps: exerciseReps,
        completed: false
    };

    workoutsArray.push(newWorkout);

    workoutForm.reset();

    console.log("Current Workouts Array:", workoutsArray);

    renderWorkouts();
    saveToStorage();
});

function renderWorkouts() {
     const totalTarget = workoutsArray.reduce(function(accumulator, workout) {
        const exerciseTotal = Number(workout.sets) * Number(workout.reps);
        return accumulator + exerciseTotal;
    }, 0);

    totalVolumeDisplay.textContent = totalTarget.toLocaleString();

    workoutContainer.innerHTML = '';

    workoutsArray.forEach(function(workout) {
        
        const workoutCard = document.createElement('div');
        
        workoutCard.classList.add('workout-card');

        if(workout.completed) {
            workoutCard.classList.add('completed');
        }

        workoutCard.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
                <input type="checkbox" 
                       class="complete-checkbox" 
                       onclick="toggleComplete(${workout.id})" 
                       ${workout.completed ? 'checked' : ''} 
                       style="width: 18px; height: 18px; cursor: pointer;">
         <div class="workout-info">
                <strong>${workout.name}</strong>
                <span>${workout.sets} sets × ${workout.reps} reps (Target: ${Number(workout.sets) * Number(workout.reps)} reps)</span>
            </div>
            <button class="delete-btn" onclick="deleteWorkout(${workout.id})">Delete</button>
        `;

        workoutContainer.appendChild(workoutCard);
    });
}

function deleteWorkout(idToDelete) {
    workoutsArray = workoutsArray.filter(function(workout) {
        return workout.id !== idToDelete;
    });
}
    function toggleComplete(id) {
    // Look through our active deck array to find the item matching the clicked ID
    workoutsArray = workoutsArray.map(function(workout) {
        if (workout.id === id) {
            // Invert the true/false completion flag
            workout.completed = !workout.completed;
        }
        return workout;
    });

    saveToStorage();
    renderWorkouts();
}

function saveToStorage() {
    localStorage.setItem('myWorkouts', JSON.stringify(workoutsArray));
}

const exerciseLibrary = {
    chest: ["Bench Press", "Incline Dumbbell Press", "Chest Flyes", "Push-ups"],
    back: ["Pull-ups", "Barbell Rows", "Lat Pulldowns", "Deadlifts"],
    legs: ["Squats", "Leg Press", "Lunges", "Romanian Deadlifts"],
    arms: ["Bicep Curls", "Tricep Pushdowns", "Hammer Curls", "Skull Crushers"]
}

function updateTimerDisplay() {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    
    timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        secondsLeft--;
        updateTimerDisplay();

        if (secondsLeft <= 0) {
            clearInterval(timerInterval); 
            timerInterval = null;
            alert(" Rest time is up! Get back to exercising!");
            secondsLeft = maxRestSeconds; 
            updateTimerDisplay();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    secondsLeft = maxRestSeconds;
    updateTimerDisplay();
}

startTimerBtn.addEventListener('click', startTimer);
resetTimerBtn.addEventListener('click', resetTimer);


const savedTheme = localStorage.getItem('appTheme') || 'light';

document.documentElement.setAttribute('data-theme', savedTheme);

themeToggleBtn.addEventListener('click', function() {
``
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';

    if (currentTheme === 'light') {
        newTheme = 'dark';
    }

    document.documentElement.setAttribute('data-theme', newTheme);
    
    localStorage.setItem('appTheme', newTheme);
});

const presetButtons = document.querySelectorAll('.timer-preset-btn');

presetButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        clearInterval(timerInterval);
        timerInterval = null;

        const chosenSeconds = Number(button.getAttribute('data-time'));
        maxRestSeconds = chosenSeconds;
        secondsLeft = chosenSeconds;
        
        updateTimerDisplay();

        presetButtons.forEach(btn => {
            btn.style.background = '#e2e8f0';
            btn.style.color = '#334155';
        });
        button.style.background = '#2563eb';
        button.style.color = 'white';
    });
});

clearAllBtn.addEventListener('click', function() {
    const userConfirmed = confirm("Are you sure you want to clear your entire routine for today?");
    
    if (!userConfirmed) return;

    workoutsArray = [];

    saveToStorage();

    renderWorkouts();
});


if (currentUser) {
    authOverlay.style.display = 'none';
    fetchLiveBroadcast();
}

authToggleMode.addEventListener('click', function() {
    if (authMode === 'login') {
        authMode = 'signup';
        authTitle.textContent = 'Create Fitness Account';
        authSubmitBtn.textContent = 'Register Member';
        authToggleMode.textContent = 'Have an account? Log In';
    } else {
        authMode = 'login';
        authTitle.textContent = ' Gym Member Login';
        authSubmitBtn.textContent = 'Login';
        authToggleMode.textContent = 'Need an account? Sign Up';
    }
});

authForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = authEmail.value.trim();
    const password = authPassword.value;

    let userDatabase = JSON.parse(localStorage.getItem('userDatabase')) || [];

    if (authMode === 'signup') {
        const userExists = userDatabase.find(user => user.email === email);
        if (userExists) {
            alert("❌ This email is already registered!");
            return;
        }

        userDatabase.push({ email: email, password: password });
        localStorage.setItem('userDatabase', JSON.stringify(userDatabase));
        alert("🎉 Registration complete! Logging you in...");
    } else {
        const user = userDatabase.find(user => user.email === email && user.password === password);
        if (!user) {
            alert("❌ Invalid email or password combination.");
            return;
        }
    }

    localStorage.setItem('currentUser', email);
    authOverlay.style.display = 'none';
    authForm.reset();

    fetchLiveBroadcast();
});

muscleGroupSelect.addEventListener('change', function() {
    const selectedGroup = muscleGroupSelect.value;

    exerciseSelect.innerHTML = '<option value="">-- Select Exercise --</option>';
    
    if (!selectedGroup) {
        exerciseSelect.disabled = true;
        exerciseSelect.innerHTML = '<option value="">-- Choose Muscle Group First --</option>';
        return;
    }

    const exerciseDatabase = {
        chest: [
            "Barbell Bench Press",
            "Incline Dumbbell Press",
            "Chest Flyes",
            "Push-ups",
            "Cable Crossovers"
        ],
        back: [
            "Deadlifts",
            "Lat Pulldowns",
            "Bent-Over Barbell Rows",
            "Pull-ups / Chin-ups",
            "Seated Cable Rows"
        ],
        legs: [
            "Barbell Squats",
            "Leg Press",
            "Romanian Deadlifts",
            "Walking Lunges",
            "Calf Raises"
        ],
        arms: [
            "Bicep Barbell Curls",
            "Tricep Overhead Extensions",
            "Hammer Curls",
            "Dips",
            "Lateral Shoulder Raises"
        ]
    };

    const movementsToLoad = exerciseDatabase[selectedGroup];

    movementsToLoad.forEach(function(workoutName) {
        const exerciseOption = document.createElement('option');
        exerciseOption.value = workoutName;
        exerciseOption.textContent = workoutName;
        exerciseSelect.appendChild(exerciseOption);
    });

    exerciseSelect.disabled = false;
});

async function fetchLiveBroadcast() {
    try {
        await new Promise(resolve => setTimeout(resolve, 800));

        const remoteBroadcastDatabase = [
            "Consistency beats intensity. Make every single repetition count today!",
            "Your only limit is you. Focus on form, control the tempo, and breathe.",
            "Hydration is key for performance. Drink water between your resting intervals!",
            "Success isn't given, it's earned in the gym. Let's maximize this session!"
        ];

        const randomIndex = Math.floor(Math.random() * remoteBroadcastDatabase.length);
        const dynamicMessage = remoteBroadcastDatabase[randomIndex];

        apiBroadcastText.textContent = ` "Today's Coach Broadcast: ${dynamicMessage}"`;
        
        apiBroadcastCard.style.display = 'block';

    } catch (error) {
        console.error("API error encountered: ", error);
        apiBroadcastText.textContent = " Unable to load active broadcast stream.";
        apiBroadcastCard.style.display = 'block';
    }
}