// Identifies the menu and player pages in the HTML file 
const menu = document.getElementById("menu");
const player = document.getElementById("player");

// List of musical note frequencies
const frequencies = {
    C: 261.63,
    D: 293.66,
    E: 329.63,
    F: 349.23,
    G: 392.00,
    A: 440.00,
    B: 493.88
};

// Loads in necessary libraries to play audio frequences
let selectedNote;
let audio;
let oscillator;

// Hides player page
player.style.display = "none";

// playNote() function- runs whenever a button is pressed
function playNote() {
    // Creates and begins an AudioContext. Oscillators and frequencies are played through this.
    if (!audio) {
        audio = new AudioContext();
    }

    audio.resume();

    // Checks if an existing oscillator is playing. If so, it will stop.
    if (oscillator) {
        oscillator.stop();
    }

    // Creates an oscillator with a given frequency, gives it volume through audio.createGain()
    oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.frequency.value = frequencies[selectedNote];
    gain.gain.value = 0.1;

    // Connects the oscillator and volume to the AudioContext, plays for one second.
    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start();
    oscillator.stop(audio.currentTime + 1);
}

// This code will apply to all "button" tagged items in the index.html file
document.querySelectorAll(".note").forEach(button => {
    
    // When a button is clicked, the menu page will disappear and be replaced with the 'replay' and 'back' buttons.
    button.onclick = function() {
        selectedNote = button.textContent;
        menu.style.display = "none";
        player.style.display = "block";
        // runs the 'playNote' function- the note will begin playing.
        playNote();
    };
});

// If the 'replay' button is clicked, the playNote() function will refire.
document.getElementById("replay").onclick = playNote;

// The back button is set up to return the player to the note menu.
document.getElementById("back").onclick = function() {
    oscillator.stop();
    player.style.display = "none";
    menu.style.display = "";
};
