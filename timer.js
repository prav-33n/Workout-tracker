const timerDisplay = document.getElementById('timer-display');
const startTimerBtn = document.getElementById('start-timer-btn');
const resetTimerBtn = document.getElementById('reset-timer-btn');

let timerInterval = null;
let secondsLeft = 90;

function updateTimerDisplay() {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

startTimerBtn.addEventListener('click', function() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        secondsLeft--;
        updateTimerDisplay();

        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("⏰ Rest time is up! Get back to lifting!");
            secondsLeft = 90;
            updateTimerDisplay();
        }
    }, 1000);
});

resetTimerBtn.addEventListener('click', function() {
    clearInterval(timerInterval);
    timerInterval = null;
    secondsLeft = 90;
    updateTimerDisplay();
});