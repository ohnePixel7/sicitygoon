const audio = document.getElementById("radio");
const btn = document.getElementById("pauseBtn");
const volumeSlider = document.getElementById("volumeSlider");
const arrow = document.getElementById("arrowHint");
const airhorn = document.getElementById("airhorn");

// try autoplay
audio.play().catch(() => {});

// pause/play toggle
btn.addEventListener("click", () => {
    if (!audio.paused) {
        audio.pause();
    } else {
        audio.play();

        // hide arrow + stop airhorn when user plays
        arrow.style.display = "none";
        airhorn.pause();
        airhorn.currentTime = 0;
    }
});

// volume control
volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});

// show arrow after 5 seconds if still paused
setTimeout(() => {
    if (audio.paused) {
        arrow.style.display = "block";

        // play airhorn
        airhorn.play().catch(() => {});
    }
}, 5000);