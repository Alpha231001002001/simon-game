// Store the full Simon pattern and the buttons pressed in the current round.
let gameSequence = [];
let playerSequence = [];

// Cache the page elements that the game updates or listens to.
const statusText = document.querySelector("#status");
const startButton = document.querySelector("#start-button");
const gameBoard = document.querySelector(".btn-container");
const gamePads = [...document.querySelectorAll(".btn")];

// Keep the valid button IDs for choosing the next random pattern color.
const colors = gamePads.map((pad) => pad.id);

// Track whether a game is active, the current level, and input lock state.
let gameStarted = false;
let level = 0;
let acceptingInput = false;
let nextLevelTimer;

// Briefly brighten one pad to show a game cue or a player press.
function flashPad(pad) {
    pad.classList.add("flash");
    window.setTimeout(() => pad.classList.remove("flash"), 250);
}

// Show each color in the current pattern in order, then allow player input.
function playSequence() {
    acceptingInput = false;

    gameSequence.forEach((color, index) => {
        window.setTimeout(() => {
            const pad = document.getElementById(color);
            if (pad) flashPad(pad);

            // Unlock input only after the final cue has had time to finish.
            if (index === gameSequence.length - 1) {
                window.setTimeout(() => {
                    acceptingInput = true;
                }, 300);
            }
        }, 650 * index + 250);
    });
}

// Advance the level, clear this round's player input, and append a new color.
function advanceLevel() {
    playerSequence = [];
    level += 1;
    statusText.textContent = `Level ${level} — watch the pattern`;

    // Math.random() is multiplied by the number of colors, not a fixed value.
    const randomIndex = Math.floor(Math.random() * colors.length);
    gameSequence.push(colors[randomIndex]);
    playSequence();
}

// Start a fresh game and begin with the first one-color pattern.
function startGame() {
    window.clearTimeout(nextLevelTimer);
    gameSequence = [];
    playerSequence = [];
    level = 0;
    gameStarted = true;
    acceptingInput = false;
    document.body.classList.remove("game-over");
    startButton.textContent = "Restart game";
    advanceLevel();
}

// End the game, show the score, and prepare the start control for another run.
function endGame() {
    gameStarted = false;
    acceptingInput = false;
    window.clearTimeout(nextLevelTimer);
    statusText.textContent = `Game over — you reached level ${level}. Press any key or tap Restart to play again.`;
    document.body.classList.add("game-over");
    startButton.textContent = "Play again";
}

// Compare the player's latest press with the matching position in the pattern.
function checkAnswer(index) {
    if (playerSequence[index] !== gameSequence[index]) {
        endGame();
        return;
    }

    // Move on only after the player has entered the complete pattern correctly.
    if (playerSequence.length === gameSequence.length) {
        acceptingInput = false;
        statusText.textContent = `Level ${level} complete!`;
        nextLevelTimer = window.setTimeout(advanceLevel, 800);
    }
}

// Record a pad press only while the player is expected to repeat the pattern.
function handlePadPress(event) {
    if (!gameStarted || !acceptingInput) return;

    const pressedPad = event.currentTarget;
    flashPad(pressedPad);
    playerSequence.push(pressedPad.id);
    checkAnswer(playerSequence.length - 1);
}

// Connect the start control and each real button to the game's event handlers.
startButton.addEventListener("click", startGame);
gameBoard.addEventListener("click", (event) => {
    if (event.target.matches(".btn")) handlePadPress({ currentTarget: event.target });
});

// Preserve the original any-key start behavior while ignoring typing in controls.
document.addEventListener("keydown", (event) => {
    const isTyping = event.target.matches("input, textarea, select, [contenteditable='true']");
    if (!isTyping && !gameStarted) startGame();
});
