/*=========================================
            SOUND SYSTEM
=========================================*/

const clickSound = document.getElementById('clickSound');

const winSound = document.getElementById('winSound');

const drawSound = document.getElementById('drawSound');

const hoverSound = document.getElementById('hoverSound');

function playClick() {
  clickSound.currentTime = 0;

  clickSound.play();
}

function playWin() {
  winSound.currentTime = 0;

  winSound.play();
}

function playDraw() {
  drawSound.currentTime = 0;

  drawSound.play();
}

function playHover() {
  hoverSound.currentTime = 0;

  hoverSound.play();
}
