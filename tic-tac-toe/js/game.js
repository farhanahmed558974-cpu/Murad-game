/*=========================================
    TIC TAC TOE GAME ENGINE
=========================================*/

const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');

const message = document.getElementById('message');

const currentPlayerText = document.getElementById('currentPlayer');

const restartBtn = document.getElementById('restartBtn');

const resetBtn = document.getElementById('resetBtn');

const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const drawScore = document.getElementById('drawScore');

const winnerModal = document.getElementById('winnerModal');

const winnerTitle = document.getElementById('winnerTitle');

const playAgainBtn = document.getElementById('playAgainBtn');

const gameMode = document.getElementById('gameMode');

const confettiContainer = document.getElementById('confettiContainer');

/*=========================================
    GAME VARIABLES
=========================================*/

let currentPlayer = 'X';

let gameRunning = true;

let boardState = ['', '', '', '', '', '', '', '', ''];

let xScore = 0;
let oScore = 0;
let draws = 0;

/*=========================================
    WIN PATTERNS
=========================================*/

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6],
];

/*=========================================
    CELL CLICK
=========================================*/

cells.forEach(cell => {
  cell.addEventListener('click', cellClicked);
});

function cellClicked() {
  const index = this.dataset.index;

  if (boardState[index] !== '' || !gameRunning) {
    return;
  }

  boardState[index] = currentPlayer;

  playClick();

  this.textContent = currentPlayer;

  this.classList.add(currentPlayer.toLowerCase());

  checkWinner();
}

/*=========================================
    CHECK WINNER
=========================================*/

function checkWinner() {
  let winner = false;

  for (let pattern of winPatterns) {
    const a = pattern[0];
    const b = pattern[1];
    const c = pattern[2];

    if (
      boardState[a] &&
      boardState[a] === boardState[b] &&
      boardState[a] === boardState[c]
    ) {
      winner = true;

      gameRunning = false;

      cells[a].classList.add('win');
      cells[b].classList.add('win');
      cells[c].classList.add('win');

      message.innerHTML = `Player ${currentPlayer} Wins!`;

      playWin();

      launchConfetti();

      setTimeout(() => {
        launchConfetti();
      }, 400);

      winnerTitle.innerHTML = `🏆🎉 Player ${currentPlayer} Wins! 🎉🏆`;

      winnerModal.classList.add('active');

      if (currentPlayer === 'X') {
        xScore++;
        scoreX.textContent = xScore;
      } else {
        oScore++;
        scoreO.textContent = oScore;
      }

      return;
    }
  }

  if (!boardState.includes('')) {
    draws++;

    drawScore.textContent = draws;

    message.innerHTML = 'Match Draw';

    winnerTitle.innerHTML = '🤝 Match Draw';

    playDraw();

    winnerModal.classList.add('active');

    gameRunning = false;

    return;
  }

  changePlayer();
}

/*=========================================
    CHANGE PLAYER
=========================================*/

function changePlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

  currentPlayerText.textContent = currentPlayer;

  if (currentPlayer === 'O' && gameMode.value !== 'pvp') {
    setTimeout(aiMove, 500);
  }
}

/*=========================================
    RESTART MATCH
=========================================*/

restartBtn.addEventListener('click', restartGame);

function restartGame() {
  boardState = ['', '', '', '', '', '', '', '', ''];

  cells.forEach(cell => {
    cell.textContent = '';

    cell.classList.remove('x');
    cell.classList.remove('o');
    cell.classList.remove('win');
  });

  currentPlayer = 'X';

  currentPlayerText.textContent = 'X';

  message.innerHTML = '';

  clearConfetti();

  gameRunning = true;
}

/*=========================================
    RESET SCORE
=========================================*/

resetBtn.addEventListener('click', () => {
  xScore = 0;
  oScore = 0;
  draws = 0;

  scoreX.textContent = 0;
  scoreO.textContent = 0;
  drawScore.textContent = 0;

  restartGame();
});

playAgainBtn.addEventListener('click', () => {
  winnerModal.classList.remove('active');

  restartGame();
  winnerModal.classList.remove('active');
});

document.querySelectorAll('button').forEach(button => {
  button.addEventListener('mouseenter', () => {
    playHover();
  });
});

/*=========================================
    CONFETTI ANIMATION
=========================================*/

function clearConfetti() {
  confettiContainer.innerHTML = '';
}

function launchConfetti() {
  const colors = [
    '#e53935',
    '#fb8c00',
    '#fdd835',
    '#43a047',
    '#1e88e5',
    '#8e24aa',
    '#ff4081',
    '#00bcd4',
    '#ff6f00',
    '#76ff03',
    '#e040fb',
    '#ffd600',
  ];

  const shapes = ['square', 'circle', 'star'];

  const totalConfetti = 180;

  for (let i = 0; i < totalConfetti; i++) {
    const confetti = document.createElement('div');

    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    confetti.classList.add('confetti', shape);

    const leftPos = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = 2.5 + Math.random() * 3;
    const drift = (Math.random() - 0.5) * 300;

    confetti.style.left = leftPos + 'vw';
    confetti.style.animationDelay = delay + 's';
    confetti.style.animationDuration = duration + 's';
    confetti.style.setProperty('--drift', drift + 'px');

    if (shape === 'star') {
      confetti.style.borderBottomColor = color;
    } else {
      confetti.style.background = color;
    }

    confettiContainer.appendChild(confetti);

    setTimeout(
      () => {
        confetti.remove();
      },
      (delay + duration) * 1000 + 200,
    );
  }

  const burstCount = 60;

  for (let i = 0; i < burstCount; i++) {
    const confetti = document.createElement('div');

    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    confetti.classList.add('confetti', shape);

    const angle = (i / burstCount) * Math.PI * 2;
    const distance = 30 + Math.random() * 50;
    const xDrift = Math.cos(angle) * distance;
    const yStart = 50 + (Math.sin(angle) * 10);

    confetti.style.left = '50vw';
    confetti.style.top = yStart + 'vh';
    confetti.style.animationDelay = (Math.random() * 0.3) + 's';
    confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
    confetti.style.setProperty('--drift', (xDrift * 2) + 'px');

    if (shape === 'star') {
      confetti.style.borderBottomColor = color;
    } else {
      confetti.style.background = color;
    }

    confettiContainer.appendChild(confetti);

    setTimeout(
      () => {
        confetti.remove();
      },
      4500,
    );
  }
}
