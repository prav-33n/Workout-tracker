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
        reps: exerciseReps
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

        workoutCard.innerHTML = `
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

    renderWorkouts();
    saveToStorage();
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
            secondsLeft = 90; 
            updateTimerDisplay();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    secondsLeft = 90;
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