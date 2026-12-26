const music = new Audio("music/love.mp3");

music.loop = true;
music.volume = 0.5;

// Remember the last position
music.currentTime = 0;

let savedTime = localStorage.getItem("musicTime");
let wasPlaying = localStorage.getItem("musicPlaying");

music.addEventListener("loadedmetadata", () => {
    if (savedTime) {
        music.currentTime = Number(savedTime);
    }

    if (wasPlaying === "true") {
        music.play().catch(() => {
            updateButton("♡ Tap to Continue Music");
        });
    }
});

music.addEventListener("timeupdate", () => {
    localStorage.setItem("musicTime", music.currentTime);
});

function updateButton(text) {
    const button = document.getElementById("musicBtn");
    if (button) button.innerHTML = text;
}

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            localStorage.setItem("musicPlaying", "true");
            updateButton("♡ Our Love BGM Playing");
        }).catch(error => {
            alert("Music couldn't play: " + error.message);
        });
    } else {
        music.pause();
        localStorage.setItem("musicPlaying", "false");
        updateButton("♡ Play Our Love BGM");
    }
}

music.addEventListener("play", () => {
    updateButton("♡ Our Love BGM Playing");
});

music.addEventListener("pause", () => {
    if (localStorage.getItem("musicPlaying") === "false") {
        updateButton("♡ Play Our Love BGM");
    }
});