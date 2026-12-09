// Check if puzzles are solved
let circuitSolved = false;
let phoneSolved = false;
let canChangeRoom = false;
// Check if parts of phone puzzle are solved
let wordSolved = false;
let numberSolved = false;

// Open vent when both puzzles are solved
function checkPuzzles() {
  if (circuitSolved == true && phoneSolved == true) {
    document.getElementById("vent").style.display = "none";
    canChangeRoom = true;
  }
}

const colorCycle = ["purple", "blue", "red", "yellow"];
const targetSequence = ["red", "yellow", "purple", "blue"];
let won = false;

const cycleButtons = document.querySelectorAll(".cycle-btn");

// Keep track of each button's selected color
let currentColors = ["blue", "purple", "yellow", "red"];

cycleButtons.forEach((button, index) => {
  let currentIndex = 0;

  button.addEventListener("click", () => {
    if (won) return;

    // Cycle through colors
    const selectedColor = colorCycle[currentIndex];

    button.style.backgroundColor = selectedColor;
    currentColors[index] = selectedColor;

    currentIndex = (currentIndex + 1) % colorCycle.length;

    checkPuzzle();
  });
});

function checkPuzzle() {
  const isMatch = currentColors.every(
    (color, index) => color === targetSequence[index]
  );

  if (isMatch) {
    lockPuzzleWin();
  }
}

function lockPuzzleWin() {
  if (won) return;

  won = true;

  // Mark circuit puzzle as solved
  circuitSolved = true;
  checkPuzzles();

  console.log("Power restored! Circuit locked.");

  cycleButtons.forEach((button) => {
    button.style.opacity = "0.6";
    button.style.cursor = "default";
  });
}

// PHONE PUZZLE
document.addEventListener("DOMContentLoaded", function () {
  let inputs = document.querySelectorAll(".letterSlots input");

  inputs.forEach(function (input) {
    input.addEventListener("input", checkWord);
  });

  function checkWord() {
    let word = "";

    inputs.forEach(function (input, index) {
      let letter = input.value.toUpperCase();

      word += letter;

      if (letter === "BONBON"[index]) {
        input.style.backgroundColor = "green";
        input.style.color = "white";
      } else {
        input.style.backgroundColor = "";
        input.style.color = "";
      }
    });

    if (word === "BONBON") {
      inputs.forEach(function (input) {
        input.disabled = true;
      });

      document.getElementById("cheer").play();
      document.getElementById("tangledWord").style.display = "none";

      wordSolved = true;
      checkPhonePuzzle();
    }
  }

  let phoneInput = document.querySelector(".phoneNumber input");

  phoneInput.addEventListener("input", checkPhoneNumber);

  function checkPhoneNumber() {
    let number = phoneInput.value.replace(/-/g, "");

    if (number.length > 3) {
      number = number.slice(0, 3) + "-" + number.slice(3);
    }

    if (number.length > 7) {
      number = number.slice(0, 7) + "-" + number.slice(7);
    }

    phoneInput.value = number;

    if (number === "215-142-1514") {
      phoneInput.disabled = true;
      numberSolved = true;
      checkPhonePuzzle();
    }
  }

  // Check if both phone puzzle parts are solved
  function checkPhonePuzzle() {
    if (wordSolved == true && numberSolved == true) {
      phoneSolved = true;
      checkPuzzles();
    }
  }
}); // CLOSE DOMContentLoaded

// MODAL FUNCTIONS
function showModal() {
  document.getElementById("myModal").style.display = "flex";
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

function openModal3() {
  document.getElementById("myModal3").style.display = "flex";
}

function hideModal3() {
  document.getElementById("myModal3").style.display = "none";
}

// HINT FUNCTIONS
function showHint3() {
  document.getElementById("myModal3").style.display = "none";
  document.getElementById("hintModal").style.display = "flex";

  let sound = document.getElementById("jumpscareSound");

  setTimeout(function () {
    sound.currentTime = 0;
    sound.play();
  }, 1000);
}

function hideHint3() {
  document.getElementById("hintModal").style.display = "none";
  document.getElementById("myModal3").style.display = "flex";
}
function nextEscapeRoomPage() {
  window.location.href =
    "https://jpnumberone.github.io/Sister-Location-Escape/";
}
function enterNextRoom() {
  if (canChangeRoom == true) {
    nextEscapeRoomPage();
  }
}
