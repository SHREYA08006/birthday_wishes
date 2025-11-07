// Page navigation
function nextPage(num) {
  document.getElementById(`page${num}`).classList.add('hidden');
  document.getElementById(`page${num + 1}`).classList.remove('hidden');
}

// Reveal hidden message
function revealMessage() {
  const msg = document.getElementById('message');
  msg.style.display = msg.style.display === 'block' ? 'none' : 'block';
}

// Gift box explosion
function openGift() {
  const text = document.getElementById('finalText');
  const bye = document.getElementById('byeText');
  text.classList.remove('hidden');
  bye.classList.remove('hidden');
  for (let i = 0; i < 100; i++) {
    createConfetti();
  }
}

// Confetti creation
function createConfetti() {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');
  confetti.style.left = Math.random() * window.innerWidth + 'px';
  confetti.style.backgroundColor =
    `hsl(${Math.random() * 360}, 100%, 50%)`;
  confetti.style.animationDuration = 2 + Math.random() * 3 + 's';
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 5000);
}

// Floating Hearts everywhere
function createHearts() {
  const heartsContainer = document.getElementById('hearts-container');
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = 4 + Math.random() * 3 + 's';
    heart.style.fontSize = 16 + Math.random() * 20 + 'px';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }, 300);
}

createHearts();
