let timeLeft = 600;
const timer = document.getElementById("timer");
const modal = document.getElementById("modal");
function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    if (timeLeft <= 60) {
        timer.classList.add("warning");
    }
    if (timeLeft <= 0) {
        clearInterval(countdown);
        modal.style.display = "flex";
    }
    timeLeft--;
}
function closeModal() {
    modal.style.display = "none";
}
updateTimer();
const countdown = setInterval(updateTimer, 1000);