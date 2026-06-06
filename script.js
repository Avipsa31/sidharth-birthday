const birthday = new Date("June 7, 2026 00:00:00");

function updateCountdown() {

    const now = new Date();
    const diff = birthday - now;

    if (diff <= 0) {
        document.getElementById("countdown").innerHTML =
        "🎉 Happy Birthday Sidharth! 🎂";
        return;
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));

    document.getElementById("countdown").innerHTML =
    `⏳ Only ${hours} Hours Left Until Your Birthday!`;
}

updateCountdown();
setInterval(updateCountdown, 1000);