const workoutForm = document.getElementById('workout-form');
const exerciseInput = document.getElementById('exercise-name');
const setsInput = document.getElementById('exercise-sets');
const repsInput = document.getElementById('exercise-reps');
const targetInput = document.getElementById('exercise-target');
const workoutContainer = document.getElementById('workout-container');

let workoutsArray = JSON.parse(localStorage.getItem('myWorkouts')) || [];
workoutForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const exerciseName = exerciseInput.value;
    const exerciseTarget= targetInput.value;
    const exerciseSets = setsInput.value;
    const exerciseReps = repsInput.value;

    const newWorkout = {
        id: Date.now(),
        name: exerciseName,
        target: exerciseTarget,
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
    workoutContainer.innerHTML = '';

    workoutsArray.forEach(function(workout) {
        
        const workoutCard = document.createElement('div');
        
        workoutCard.classList.add('workout-card');

        workoutCard.innerHTML = `
            <div>
                <strong>${workout.name}</strong>: ${workout.sets} sets × ${workout.reps} reps @ ${workout.target}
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


