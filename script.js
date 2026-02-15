const name = "PRINCESS"; // CHANGE NAME HERE 😈
document.getElementById("name").textContent = name;

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const loveLetter = document.getElementById("loveLetter");
const quiz = document.getElementById("quiz");
const quizBtns = document.querySelectorAll(".quizBtn");
const quizResult = document.getElementById("quizResult");

const letterText = "I was trying to act cool... but honestly, I like you a lot. So let’s stop pretending 😏💘";

let index = 0;
function typeLetter() {
  if (index < letterText.length) {
    loveLetter.textContent += letterText.charAt(index);
    index++;
    setTimeout(typeLetter, 50);
  }
}
typeLetter();

// Savage No button 😈
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
  result.textContent = "Knew it 😌💖 You’re mine now.";
  spawnHearts(30);
  spawnConfetti(40);
  quiz.classList.remove("hidden");
});

quizBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.answer === "right") {
      quizResult.textContent = "Correct 😏 I knew you were smart.";
      spawnHearts(20);
    } else {
      quizResult.textContent = "Wrong 😈 But I’ll forgive you.";
    }
  });
});

function spawnHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 16 + Math.random() * 30 + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }
}

function spawnConfetti(count) {
  const pieces = ["🎉", "✨", "💖", "💥"];
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.fontSize = 14 + Math.random() * 20 + "px";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}
