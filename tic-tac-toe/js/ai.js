/*=========================================
            AI ENGINE
=========================================*/

function aiMove() {
  if (!gameRunning) {
    return;
  }

  switch (gameMode.value) {
    case 'easy':
      easyMove();

      break;

    case 'medium':
      mediumMove();

      break;

    case 'hard':
      mediumMove();

      break;
  }
}

/*=========================================
            EASY AI
=========================================*/

function easyMove() {
  let empty = [];

  boardState.forEach((cell, index) => {
    if (cell === '') {
      empty.push(index);
    }
  });

  const move = empty[Math.floor(Math.random() * empty.length)];

  playAI(move);
}

/*=========================================
            MEDIUM AI
=========================================*/

function mediumMove() {
  let move = findWinningMove('O');

  if (move == -1) {
    move = findWinningMove('X');
  }

  if (move == -1) {
    let empty = [];

    boardState.forEach((cell, index) => {
      if (cell === '') {
        empty.push(index);
      }
    });

    move = empty[Math.floor(Math.random() * empty.length)];
  }

  playAI(move);
}

/*=========================================
        FIND WINNING MOVE
=========================================*/

function findWinningMove(player) {
  for (let pattern of winPatterns) {
    let values = pattern.map(i => boardState[i]);

    let countPlayer = values.filter(v => v === player).length;

    let countEmpty = values.filter(v => v === '').length;

    if (countPlayer === 2 && countEmpty === 1) {
      return pattern[values.indexOf('')];
    }
  }

  return -1;
}

/*=========================================
            PLAY MOVE
=========================================*/

function playAI(index) {
  boardState[index] = 'O';

  cells[index].textContent = 'O';

  cells[index].classList.add('o');

  playClick();

  checkWinner();
}
