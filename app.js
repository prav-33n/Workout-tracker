const workoutForm = document.getElementById('workout-form');
const exerciseInput = document.getElementById('exercise-name');
const weightInput = document.getElementById('exercise-weight');
const workoutContainer = document.getElementById('workout-container');

let workoutsArray = [];
workoutForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const exerciseName = exerciseInput.value;
    const exerciseWeight = weightInput.value;

    const newWorkout = {
        id: Date.now(),
        name: exerciseName,
        weight: exerciseWeight
    };

    workoutsArray.push(newWorkout);

    workoutForm.reset();

    console.log("Current Workouts Array:", workoutsArray);
    renderWorkouts();
});

function renderWorkouts() {
    workoutContainer.innerHTML = '';

    workoutsArray.forEach(function(workout) {
        
        const workoutCard = document.createElement('div');
        
        workoutCard.classList.add('workout-card');

        workoutCard.innerHTML = `
            <div>
                <strong>${workout.name}</strong> - ${workout.weight} kg
            </div>
            <button class="delete-btn" onclick="deleteWorkout(${workout.id})">Delete</button>
        `;

        workoutContainer.appendChild(workoutCard);
    });
}