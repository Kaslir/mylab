const audio = document.getElementById("audio");
const volumeSlider = document.getElementById("volumeSlider");
const timeDisplay = document.getElementById("timeDisplay");

let isLooping = false;
function playAudio() {
    audio.play();
}
function pauseAudio() {
    audio.pause();
}
volumeSlider.addEventListener("input", function () {
    audio.volume = volumeSlider.value;
});
function toggleMute() {
    audio.muted = !audio.muted;
}
function toggleLoop() {
    isLooping = !isLooping;
    audio.loop = isLooping;

    const loopBtn = event.target;
    loopBtn.textContent = isLooping ? "Loop On" : "Loop Off";
}

audio.addEventListener("timeupdate", function () {
    timeDisplay.textContent = "Playback Time: " + audio.currentTime.toFixed(1) + " sec";
});

document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault();
        audio.paused ? audio.play() : audio.pause();
    }
    if (event.code === "ArrowUp") {
        audio.volume = Math.min(audio.volume + 0.1, 1);
        volumeSlider.value = audio.volume;
    }
    if (event.code === "ArrowDown") {
        audio.volume = Math.max(audio.volume - 0.1, 0);
        volumeSlider.value = audio.volume;
    }
    if (event.code === "KeyM") {
        audio.muted = !audio.muted;
    }
});