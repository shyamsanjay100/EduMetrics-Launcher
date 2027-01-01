// Clean, reliable redirect after showing your cover-up progress animation
const EDUMETRICS_APP_URL = "https://edumetrics-ecbxmbksyvqqcpmmrbnxth.streamlit.app/";

const launchButton = document.getElementById("launchButton");
const launchOverlay = document.getElementById("launchOverlay");
const launchStatus = document.getElementById("launchStatus");
const launchProgress = document.getElementById("launchProgress");

const statusMessages = [
    "Initializing analytics engine...",
    "Loading student records & GPA modules...",
    "Preparing performance dashboard...",
    "Launching EduMetrics..."
];

if (launchButton) {
    launchButton.addEventListener("click", (e) => {
        e.preventDefault();
        launchOverlay.style.display = "flex";

        let step = 0;
        let progress = 20;
        launchProgress.style.width = progress + "%";

        const timer = setInterval(() => {
            step++;
            if (step < statusMessages.length) {
                launchStatus.textContent = statusMessages[step];
            }
            progress += 25;
            launchProgress.style.width = Math.min(progress, 100) + "%";

            if (progress >= 100) {
                clearInterval(timer);
                setTimeout(() => {
                    window.location.href = EDUMETRICS_APP_URL;
                }, 400);
            }
        }, 750);
    });
}
