const menu = document.getElementById("menu");
const player = document.getElementById("player");

const frequencies = {
    C: 261.63,
    D: 293.66,
    E: 329.63,
    F: 349.23,
    G: 392.00,
    A: 440.00,
    B: 493.88
};

let selectedNote;
let audio;
let oscillator;

player.style.display = "none";

function playNote() {
    if (!audio) {
        audio = new AudioContext();
    }

    audio.resume();

    if (oscillator) {
        oscillator.stop();
    }

    oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.frequency.value = frequencies[selectedNote];
    gain.gain.value = 0.1;

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start();
    oscillator.stop(audio.currentTime + 1);
}

document.querySelectorAll(".note").forEach(button => {
    button.onclick = function() {
        selectedNote = button.textContent;
        menu.style.display = "none";
        player.style.display = "block";
        playNote();
    };
});

document.getElementById("replay").onclick = playNote;

document.getElementById("back").onclick = function() {
    oscillator.stop();
    player.style.display = "none";
    menu.style.display = "";
};
