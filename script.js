// =====================================================
// GLAMORA - script.js
// Part 1: Navigation (homepage <-> game screen)
// Part 2: Toast message (for games that are not ready yet)
// Part 3: Rock Paper Scissors
// =====================================================


// =====================================================
// PART 1: FIND THE ELEMENTS WE NEED
// =====================================================
const homeView = document.getElementById("home-view");
const gameView = document.getElementById("game-view");
const gamePanels = document.querySelectorAll(".game-panel");
const backButton = document.getElementById("back-btn");
const logoLink = document.getElementById("logo-link");
const playButtons = document.querySelectorAll(".play-btn");
const toast = document.getElementById("toast");
const yearSpan = document.getElementById("year");

// Games that are finished. We add a new name here each time we build a game.
const readyGames = ["rps", "guess", "simon", "tictactoe"];

// Show the current year in the footer
yearSpan.textContent = new Date().getFullYear();


// =====================================================
// PART 2: NAVIGATION AND TOAST
// =====================================================

// Opens one game. gameId is "rps", "simon", etc.
function showGame(gameId) {
  homeView.hidden = true;     // hide the homepage
  gameView.hidden = false;    // show the game screen

  // First hide every game panel...
  gamePanels.forEach(function (panel) {
    panel.hidden = true;
  });

  // ...then show only the one we want. Panel ids look like "rps-game".
  document.getElementById(gameId + "-game").hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Goes back to the homepage
function showHome() {
  resetRps();                 // start the games fresh next time
  resetGuess();
  resetSimon();
  resetTicTacToe();
  gameView.hidden = true;
  homeView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// The pop-up message
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2500);
}

// Play Now buttons: open the game if it is ready, otherwise show a message
playButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const gameId = button.dataset.game;     // from data-game="rps"
    const gameName = button.dataset.name;   // from data-name="Rock Paper Scissors"

    if (readyGames.includes(gameId)) {
      showGame(gameId);
    } else {
      showToast(gameName + " is coming soon!");
    }
  });
});

// Back to Home button
backButton.addEventListener("click", showHome);

// Clicking the Glamora logo also goes home
logoLink.addEventListener("click", function (event) {
  event.preventDefault();     // stop the link from jumping on its own
  showHome();
});


// =====================================================
// PART 3: ROCK PAPER SCISSORS
// =====================================================

// --- 3.1 Find the game's elements ---
const rpsChoiceButtons = document.querySelectorAll(".choice-btn");
const rpsPlayerHand = document.getElementById("rps-player-hand");
const rpsComputerHand = document.getElementById("rps-computer-hand");
const rpsResult = document.getElementById("rps-result");
const rpsPlayerScoreText = document.getElementById("rps-player-score");
const rpsDrawScoreText = document.getElementById("rps-draw-score");
const rpsComputerScoreText = document.getElementById("rps-computer-score");
const rpsRestartButton = document.getElementById("rps-restart");

// --- 3.2 The game's data ---
const choices = ["rock", "paper", "scissors"];

// An object that connects each choice to its emoji
const handEmoji = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

// Variables that change while playing
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;
let revealTimer;   // remembers the countdown before the result appears

// --- 3.3 The computer picks randomly ---
function getComputerChoice() {
  // Math.random() gives a number from 0 up to (but not including) 1.
  // Multiply by 3 -> 0 to 2.99..., Math.floor cuts off the decimals -> 0, 1 or 2
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// --- 3.4 Decide who wins ---
// Returns "draw", "player" or "computer"
function getWinner(player, computer) {
  if (player === computer) {
    return "draw";
  }

  // These are the three ways the player can win
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "player";
  }

  // If it is not a draw and the player did not win, the computer won
  return "computer";
}

// --- 3.5 Small helper functions ---
function updateRpsScores() {
  rpsPlayerScoreText.textContent = playerScore;
  rpsDrawScoreText.textContent = drawScore;
  rpsComputerScoreText.textContent = computerScore;
}

// true = turn the three buttons off, false = turn them back on
function setChoiceButtonsDisabled(isDisabled) {
  rpsChoiceButtons.forEach(function (button) {
    button.disabled = isDisabled;
  });
}

// --- 3.6 Play one round ---
function playRound(playerChoice) {
  // Step 1: stop extra clicks while the round is happening
  setChoiceButtonsDisabled(true);

  // Step 2: both hands shake as a fist for a moment
  rpsPlayerHand.textContent = handEmoji.rock;
  rpsComputerHand.textContent = handEmoji.rock;
  rpsPlayerHand.classList.add("shaking");
  rpsComputerHand.classList.add("shaking");
  rpsResult.textContent = "Rock... Paper... Scissors...";
  rpsResult.className = "result-message";

  // Step 3: after 0.8 seconds (800 milliseconds), show the result
  revealTimer = setTimeout(function () {
    revealResult(playerChoice);
  }, 800);
}

function revealResult(playerChoice) {
  const computerChoice = getComputerChoice();
  const winner = getWinner(playerChoice, computerChoice);

  // Stop shaking and show what each side really chose
  rpsPlayerHand.classList.remove("shaking");
  rpsComputerHand.classList.remove("shaking");
  rpsPlayerHand.textContent = handEmoji[playerChoice];
  rpsComputerHand.textContent = handEmoji[computerChoice];

  // Update the score and the message
  if (winner === "player") {
    playerScore++;
    rpsResult.textContent = "You win this round!";
    rpsResult.className = "result-message result-win";
  } else if (winner === "computer") {
    computerScore++;
    rpsResult.textContent = "Computer wins this round!";
    rpsResult.className = "result-message result-lose";
  } else {
    drawScore++;
    rpsResult.textContent = "It's a draw!";
    rpsResult.className = "result-message result-draw";
  }

  updateRpsScores();
  setChoiceButtonsDisabled(false);   // the player can choose again
}

// --- 3.7 Restart the game ---
function resetRps() {
  clearTimeout(revealTimer);         // cancel a round that is still in progress

  playerScore = 0;
  computerScore = 0;
  drawScore = 0;
  updateRpsScores();

  rpsPlayerHand.textContent = "?";
  rpsComputerHand.textContent = "?";
  rpsPlayerHand.classList.remove("shaking");
  rpsComputerHand.classList.remove("shaking");
  rpsResult.textContent = "Make your choice!";
  rpsResult.className = "result-message";

  setChoiceButtonsDisabled(false);
}

// --- 3.8 Connect the buttons ---
rpsChoiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    playRound(button.dataset.choice);   // "rock", "paper" or "scissors"
  });
});

rpsRestartButton.addEventListener("click", resetRps);


// =====================================================
// PART 4: NUMBER GUESSING
// =====================================================

// --- 4.1 Find the game's elements ---
const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const guessSubmitButton = guessForm.querySelector(".guess-submit");
const guessHint = document.getElementById("guess-hint");
const guessAttemptsText = document.getElementById("guess-attempts");
const guessBestText = document.getElementById("guess-best");
const guessRestartButton = document.getElementById("guess-restart");

// --- 4.2 The game's data ---
const GUESS_MIN = 1;
const GUESS_MAX = 100;

let secretNumber = 0;   // the number the player must find
let guessAttempts = 0;  // how many guesses this game
let bestScore = null;   // fewest attempts this session (null = none yet)

// --- 4.3 The computer picks a secret number ---
function pickSecretNumber() {
  // 100 possible values (1 to 100): 0 to 99, then add 1
  return Math.floor(Math.random() * (GUESS_MAX - GUESS_MIN + 1)) + GUESS_MIN;
}

// --- 4.4 Compare a guess with the secret number ---
// Returns "low", "high" or "correct"
function checkGuess(guess, secret) {
  if (guess < secret) {
    return "low";
  }
  if (guess > secret) {
    return "high";
  }
  return "correct";
}

// --- 4.5 Start a new game ---
function resetGuess() {
  secretNumber = pickSecretNumber();
  guessAttempts = 0;

  guessAttemptsText.textContent = guessAttempts;
  guessBestText.textContent = bestScore === null ? "-" : bestScore;
  guessHint.textContent = "Make your first guess!";
  guessHint.className = "result-message";

  guessInput.value = "";
  guessInput.disabled = false;
  guessSubmitButton.disabled = false;
}

// --- 4.6 Handle each guess ---
guessForm.addEventListener("submit", function (event) {
  // Stop the form from reloading the whole page
  event.preventDefault();

  // The input gives text; Number() turns it into a number
  const guess = Number(guessInput.value);

  // Reject anything that is not a whole number from 1 to 100.
  // This does not count as an attempt.
  if (!Number.isInteger(guess) || guess < GUESS_MIN || guess > GUESS_MAX) {
    guessHint.textContent = "Please enter a whole number from 1 to 100.";
    guessHint.className = "result-message";
    return;
  }

  guessAttempts++;
  guessAttemptsText.textContent = guessAttempts;

  const result = checkGuess(guess, secretNumber);

  if (result === "low") {
    guessHint.textContent = "Too Low! Go higher.";
    guessHint.className = "result-message result-draw";
  } else if (result === "high") {
    guessHint.textContent = "Too High! Go lower.";
    guessHint.className = "result-message result-draw";
  } else {
    // Correct guess: show the win and lock the input until "New Game"
    guessHint.textContent = "Correct! You found it in " + guessAttempts + " tries.";
    guessHint.className = "result-message result-win";

    if (bestScore === null || guessAttempts < bestScore) {
      bestScore = guessAttempts;
    }
    guessBestText.textContent = bestScore;

    guessInput.disabled = true;
    guessSubmitButton.disabled = true;
  }

  guessInput.value = "";
  guessInput.focus();
});

// --- 4.7 Connect the restart button and start the first game ---
guessRestartButton.addEventListener("click", resetGuess);

resetGuess();


// =====================================================
// PART 5: SIMON SAYS
// =====================================================

// --- 5.1 Find the game's elements ---
const simonPads = document.querySelectorAll(".simon-pad");
const simonStartButton = document.getElementById("simon-start");
const simonStatus = document.getElementById("simon-status");
const simonLevelText = document.getElementById("simon-level");
const simonScoreText = document.getElementById("simon-score");

// --- 5.2 The game's data ---
const SIMON_COLORS = ["pink", "lavender", "mint", "sky"];

// Each colour plays its own pitch (in Hz). Higher number = higher sound.
const simonTones = { pink: 330, lavender: 392, mint: 523, sky: 659 };

const POINTS_PER_LEVEL = 10;
const FLASH_TIME = 450;        // milliseconds a pad stays lit
const GAP_TIME = 250;          // milliseconds between two flashes
const NEXT_ROUND_DELAY = 900;  // pause before the next, longer sequence

// Variables that change while playing
let simonSequence = [];        // every colour so far, e.g. ["pink", "sky", "pink"]
let simonInputIndex = 0;       // which colour the player must press next
let simonLevel = 0;
let simonScore = 0;
let simonState = "idle";       // "idle", "showing", "playing" or "over"
let simonTimers = [];          // every pending timer, so we can cancel them
let audioContext = null;       // the browser's sound maker (made on first use)

// --- 5.3 Timers: a helper so we can cancel everything at once ---
function scheduleSimon(callback, delay) {
  simonTimers.push(setTimeout(callback, delay));
}

function clearSimonTimers() {
  simonTimers.forEach(function (timerId) {
    clearTimeout(timerId);
  });
  simonTimers = [];
}

// --- 5.4 Sound ---
// Browsers only allow sound after a click, so we create it inside a click.
function getAudioContext() {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }
    return audioContext;
  } catch (error) {
    return null;   // no sound support: the game still works
  }
}

function playTone(color) {
  const context = getAudioContext();
  if (!context) {
    return;
  }

  const oscillator = context.createOscillator();  // makes a simple tone
  const gain = context.createGain();              // controls the volume
  oscillator.frequency.value = simonTones[color];
  gain.gain.value = 0.2;
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.3);     // stop after 0.3 seconds
}

// --- 5.5 Light up one pad and play its sound ---
function flashPad(color) {
  const pad = document.querySelector('.simon-pad[data-color="' + color + '"]');
  pad.classList.add("lit");
  playTone(color);

  // Switch the light off after FLASH_TIME milliseconds
  scheduleSimon(function () {
    pad.classList.remove("lit");
  }, FLASH_TIME);
}

// --- 5.6 Show the whole sequence, then let the player try ---
function showSequence() {
  simonState = "showing";
  simonStatus.textContent = "Watch carefully...";
  simonStatus.className = "result-message";

  // Flash each colour one after another. Each flash starts a little later.
  const stepTime = FLASH_TIME + GAP_TIME;
  simonSequence.forEach(function (color, index) {
    scheduleSimon(function () {
      flashPad(color);
    }, 600 + index * stepTime);
  });

  // When the last flash is over, it is the player's turn
  const endTime = 600 + simonSequence.length * stepTime;
  scheduleSimon(function () {
    simonState = "playing";
    simonInputIndex = 0;
    simonStatus.textContent = "Your turn! Repeat the pattern.";
  }, endTime);
}

// --- 5.7 Start a new round: add one random colour ---
function nextRound() {
  simonLevel++;

  const randomIndex = Math.floor(Math.random() * SIMON_COLORS.length);
  simonSequence.push(SIMON_COLORS[randomIndex]);

  simonLevelText.textContent = simonLevel;
  showSequence();
}

// --- 5.8 Handle a pad click from the player ---
function handlePadClick(color) {
  // Ignore clicks while the computer is showing the pattern
  if (simonState !== "playing") {
    return;
  }

  flashPad(color);   // show which pad was pressed

  // Wrong colour: the game is over
  if (color !== simonSequence[simonInputIndex]) {
    endSimonGame();
    return;
  }

  // Right colour: move on to the next colour in the pattern
  simonInputIndex++;

  // The player has repeated the whole pattern: score and next round
  if (simonInputIndex === simonSequence.length) {
    simonState = "showing";          // block more clicks while we wait
    simonScore += POINTS_PER_LEVEL;
    simonScoreText.textContent = simonScore;
    simonStatus.textContent = "Correct! Get ready...";
    simonStatus.className = "result-message result-win";
    scheduleSimon(nextRound, NEXT_ROUND_DELAY);
  }
}

// --- 5.9 Game over ---
function endSimonGame() {
  simonState = "over";
  simonStatus.textContent = "Oops! Game over. You reached level " + simonLevel + ".";
  simonStatus.className = "result-message result-lose";
  simonStartButton.textContent = "Play Again";
}

// --- 5.10 Reset everything to the start screen ---
function resetSimon() {
  clearSimonTimers();
  simonPads.forEach(function (pad) {
    pad.classList.remove("lit");
  });

  simonSequence = [];
  simonInputIndex = 0;
  simonLevel = 0;
  simonScore = 0;
  simonState = "idle";

  simonLevelText.textContent = simonLevel;
  simonScoreText.textContent = simonScore;
  simonStatus.textContent = "Press Start to play.";
  simonStatus.className = "result-message";
  simonStartButton.textContent = "Start";
}

// --- 5.11 Start button: reset, then begin the first round ---
function startSimon() {
  getAudioContext();   // create the sound inside this click
  resetSimon();
  simonStartButton.textContent = "Restart";
  nextRound();
}

// --- 5.12 Connect the buttons ---
simonStartButton.addEventListener("click", startSimon);

simonPads.forEach(function (pad) {
  pad.addEventListener("click", function () {
    getAudioContext();                // needed for sound on the first click
    handlePadClick(pad.dataset.color);
  });
});

resetSimon();


// =====================================================
// PART 6: TIC TAC TOE (two players, one screen)
// =====================================================

// --- 6.1 Find the game's elements ---
const tttCells = document.querySelectorAll(".ttt-cell");
const tttStatus = document.getElementById("ttt-status");
const tttXScoreText = document.getElementById("ttt-x-score");
const tttDrawScoreText = document.getElementById("ttt-draw-score");
const tttOScoreText = document.getElementById("ttt-o-score");
const tttNewRoundButton = document.getElementById("ttt-new-round");
const tttRestartButton = document.getElementById("ttt-restart");

// --- 6.2 The game's data ---
// The eight ways to get three in a row.
// Each number is a cell: 0 1 2 / 3 4 5 / 6 7 8
const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

let tttBoard = [];          // 9 items: "X", "O" or "" (empty)
let tttCurrentPlayer = "X"; // whose turn it is
let tttGameOver = false;
let tttScores = { X: 0, O: 0, draw: 0 };

// --- 6.3 Check for a winner ---
// Returns the winning line (an array of 3 cell numbers), or null
function findWinningLine(board, player) {
  for (let i = 0; i < WINNING_LINES.length; i++) {
    const line = WINNING_LINES[i];
    // every() is true when all three cells belong to this player
    if (line.every(function (cell) { return board[cell] === player; })) {
      return line;
    }
  }
  return null;
}

// True when no cell is empty any more
function isBoardFull(board) {
  return board.every(function (cell) { return cell !== ""; });
}

// --- 6.4 Screen updates ---
function updateTttScores() {
  tttXScoreText.textContent = tttScores.X;
  tttDrawScoreText.textContent = tttScores.draw;
  tttOScoreText.textContent = tttScores.O;
}

// Clears the board and the screen, but keeps the scores
function clearTttBoard() {
  tttBoard = ["", "", "", "", "", "", "", "", ""];
  tttCurrentPlayer = "X";
  tttGameOver = false;

  tttCells.forEach(function (cell) {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x-mark", "o-mark", "win-cell");
  });

  tttStatus.textContent = "Player X's turn";
  tttStatus.className = "result-message";
}

// --- 6.5 Handle a click on a cell ---
function handleTttClick(index) {
  // Ignore the click if the game has ended or the cell is already filled
  if (tttGameOver || tttBoard[index] !== "") {
    return;
  }

  // Put the current player's mark in the board and on the screen
  tttBoard[index] = tttCurrentPlayer;
  const cell = tttCells[index];
  cell.textContent = tttCurrentPlayer;
  cell.classList.add(tttCurrentPlayer === "X" ? "x-mark" : "o-mark");
  cell.disabled = true;

  // Did this move win the game?
  const winningLine = findWinningLine(tttBoard, tttCurrentPlayer);
  if (winningLine) {
    finishTttGame(tttCurrentPlayer, winningLine);
    return;
  }

  // No winner, but no empty cells left: a draw
  if (isBoardFull(tttBoard)) {
    finishTttGame(null, null);
    return;
  }

  // Game continues: switch player
  tttCurrentPlayer = tttCurrentPlayer === "X" ? "O" : "X";
  tttStatus.textContent = "Player " + tttCurrentPlayer + "'s turn";
}

// --- 6.6 The game is over: winner or draw ---
function finishTttGame(winner, winningLine) {
  tttGameOver = true;

  if (winner) {
    tttScores[winner]++;
    tttStatus.textContent = "Player " + winner + " wins!";
    tttStatus.className = "result-message result-win";

    // Highlight the three winning cells
    winningLine.forEach(function (cell) {
      tttCells[cell].classList.add("win-cell");
    });
  } else {
    tttScores.draw++;
    tttStatus.textContent = "It's a draw!";
    tttStatus.className = "result-message result-draw";
  }

  // Lock every cell until the next round
  tttCells.forEach(function (cell) {
    cell.disabled = true;
  });

  updateTttScores();
}

// --- 6.7 Restart: clear everything, including the scores ---
function resetTicTacToe() {
  tttScores = { X: 0, O: 0, draw: 0 };
  updateTttScores();
  clearTttBoard();
}

// --- 6.8 Connect the buttons ---
tttCells.forEach(function (cell) {
  cell.addEventListener("click", function () {
    handleTttClick(Number(cell.dataset.index));   // data-index="0" becomes 0
  });
});

tttNewRoundButton.addEventListener("click", clearTttBoard);
tttRestartButton.addEventListener("click", resetTicTacToe);

resetTicTacToe();
