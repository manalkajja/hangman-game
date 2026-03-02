const words = [
  { word: "javascript", hint: "Programming language" },
  { word: "elephant", hint: "Animal" },
  { word: "computer", hint: "Technology" }
];

let selected = words[Math.floor(Math.random() * words.length)];
let word = selected.word;
let guessed = [];
let lives = 6;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

document.getElementById("hint").innerText = "Hint: " + selected.hint;
document.getElementById("lives").innerText = lives;


function draw(step) {
  ctx.lineWidth = 2;

  switch (step) {
    case 1: 
      ctx.beginPath();
      ctx.moveTo(10, 240);
      ctx.lineTo(190, 240);
      ctx.stroke();
      break;
    case 2: 
      ctx.beginPath();
      ctx.moveTo(50, 240);
      ctx.lineTo(50, 20);
      ctx.lineTo(130, 20);
      ctx.lineTo(130, 40);
      ctx.stroke();
      break;
    case 3: 
      ctx.beginPath();
      ctx.arc(130, 60, 20, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 4: 
      ctx.beginPath();
      ctx.moveTo(130, 80);
      ctx.lineTo(130, 150);
      ctx.stroke();
      break;
    case 5: 
      ctx.beginPath();
      ctx.moveTo(130, 100);
      ctx.lineTo(100, 130);
      ctx.moveTo(130, 100);
      ctx.lineTo(160, 130);
      ctx.stroke();
      break;
    case 6: 
      ctx.beginPath();
      ctx.moveTo(130, 150);
      ctx.lineTo(100, 190);
      ctx.moveTo(130, 150);
      ctx.lineTo(160, 190);
      ctx.stroke();
      break;
  }
}

function displayWord() {
  document.getElementById("word").innerText =
    word.split("").map(l => guessed.includes(l) ? l : "_").join(" ");
}


function createLetters() {
  const lettersDiv = document.getElementById("letters");
  lettersDiv.innerHTML = "";

  for (let i = 65; i <= 90; i++) {
    const btn = document.createElement("button");
    btn.innerText = String.fromCharCode(i);
    btn.onclick = () => guess(btn.innerText.toLowerCase(), btn);
    lettersDiv.appendChild(btn);
  }
}

function guess(letter, btn) {
  btn.disabled = true;

  if (word.includes(letter)) {
    guessed.push(letter);
  } else {
    lives--;
    document.getElementById("lives").innerText = lives;
    draw(7 - lives);
  }

  displayWord();
  checkGame();
}


function checkGame() {
  if (!word.split("").some(l => !guessed.includes(l))) {
    setTimeout(() => alert(" YOU WIN!"), 100);
  }

  if (lives === 0) {
    setTimeout(() => alert(" GAME OVER! Word was: " + word), 100);
  }
}

function resetGame() {
  location.reload();
}

displayWord();
createLetters();
