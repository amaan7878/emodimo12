let activeCleanup = null;

function setScore(val) {
  document.getElementById('game-score').textContent = `Score: ${val}`;
}

function openGame(game) {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  const modal = document.getElementById('game-modal');
  const title = document.getElementById('modal-title');
  const stage = document.getElementById('game-stage');
  stage.innerHTML = '';
  setScore(0);
  modal.classList.remove('hidden');

  if (game === 'snake') {
    title.textContent = '🐍 Neon Snake';
    activeCleanup = initSnake(stage);
  } else if (game === 'memory') {
    title.textContent = '🃏 Memory Match';
    activeCleanup = initMemory(stage);
  } else if (game === 'whack') {
    title.textContent = '⚡ Reflex Rush';
    activeCleanup = initWhack(stage);
  } else if (game === 'tictactoe') {
    title.textContent = '❌⭕ Tic-Tac-Toe';
    activeCleanup = initTicTacToe(stage);
  }
}

function closeGame() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  document.getElementById('game-modal').classList.add('hidden');
}

/* 1. Neon Snake */
function initSnake(stage) {
  const info = document.createElement('p');
  info.style.marginBottom = '8px';
  info.style.color = '#94a3b8';
  info.textContent = 'Use Arrow Keys or WASD to move.';
  const canvas = document.createElement('canvas');
  canvas.id = 'snake-canvas';
  canvas.width = 320;
  canvas.height = 320;
  stage.append(info, canvas);

  const ctx = canvas.getContext('2d');
  const grid = 16;
  let snake = [{ x: 160, y: 160 }];
  let dx = grid, dy = 0;
  let food = { x: 80, y: 80 };
  let score = 0;

  function placeFood() {
    food.x = Math.floor(Math.random() * (canvas.width / grid)) * grid;
    food.y = Math.floor(Math.random() * (canvas.height / grid)) * grid;
  }

  function onKey(e) {
    const k = e.key.toLowerCase();
    if ((k === 'arrowup' || k === 'w') && dy === 0) { dx = 0; dy = -grid; }
    else if ((k === 'arrowdown' || k === 's') && dy === 0) { dx = 0; dy = grid; }
    else if ((k === 'arrowleft' || k === 'a') && dx === 0) { dx = -grid; dy = 0; }
    else if ((k === 'arrowright' || k === 'd') && dx === 0) { dx = grid; dy = 0; }
  }
  window.addEventListener('keydown', onKey);

  const timer = setInterval(() => {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    if (
      head.x < 0 || head.x >= canvas.width ||
      head.y < 0 || head.y >= canvas.height ||
      snake.some(s => s.x === head.x && s.y === head.y)
    ) {
      snake = [{ x: 160, y: 160 }];
      dx = grid; dy = 0;
      score = 0;
      setScore(0);
      placeFood();
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      setScore(score);
      placeFood();
    } else {
      snake.pop();
    }

    ctx.fillStyle = '#05080f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#a855f7';
    ctx.fillRect(food.x + 2, food.y + 2, grid - 4, grid - 4);
    ctx.fillStyle = '#38bdf8';
    snake.forEach(s => ctx.fillRect(s.x + 1, s.y + 1, grid - 2, grid - 2));
  }, 115);

  return () => {
    clearInterval(timer);
    window.removeEventListener('keydown', onKey);
  };
}

/* 2. Memory Match */
function initMemory(stage) {
  const emojis = ['🚀', '🎮', '💎', '🔥', '⚡', '👾', '🎯', '🌟'];
  const deck = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
  const grid = document.createElement('div');
  grid.className = 'memory-grid';
  stage.appendChild(grid);

  let flipped = [];
  let matched = 0;
  let score = 0;
  let locked = false;

  deck.forEach((emoji) => {
    const card = document.createElement('button');
    card.className = 'memory-card';
    card.textContent = '❓';
    card.onclick = () => {
      if (locked || card.classList.contains('flipped')) return;
      card.classList.add('flipped');
      card.textContent = emoji;
      flipped.push({ card, emoji });
      if (flipped.length === 2) {
        locked = true;
        const [a, b] = flipped;
        if (a.emoji === b.emoji) {
          matched += 2;
          score += 25;
          setScore(score);
          flipped = [];
          locked = false;
          if (matched === deck.length) {
            setTimeout(() => alert(`You won! Final Score: ${score}`), 150);
          }
        } else {
          setTimeout(() => {
            a.card.classList.remove('flipped');
            b.card.classList.remove('flipped');
            a.card.textContent = '❓';
            b.card.textContent = '❓';
            flipped = [];
            locked = false;
          }, 600);
        }
      }
    };
    grid.appendChild(card);
  });

  return () => {};
}

/* 3. Reflex Rush */
function initWhack(stage) {
  const status = document.createElement('p');
  status.style.marginBottom = '10px';
  status.style.color = '#94a3b8';
  status.textContent = 'Click the ⚡ as fast as you can!';
  const grid = document.createElement('div');
  grid.className = 'whack-grid';
  stage.append(status, grid);

  let score = 0;
  let activeIdx = -1;
  const cells = Array.from({ length: 9 }, (_, i) => {
    const btn = document.createElement('button');
    btn.className = 'whack-cell';
    btn.onclick = () => {
      if (i === activeIdx) {
        score += 10;
        setScore(score);
        btn.classList.remove('active');
        btn.textContent = '';
        activeIdx = -1;
      }
    };
    grid.appendChild(btn);
    return btn;
  });

  const timer = setInterval(() => {
    cells.forEach(c => { c.classList.remove('active'); c.textContent = ''; });
    activeIdx = Math.floor(Math.random() * 9);
    cells[activeIdx].classList.add('active');
    cells[activeIdx].textContent = '⚡';
  }, 700);

  return () => clearInterval(timer);
}

/* 4. Tic-Tac-Toe */
function initTicTacToe(stage) {
  const status = document.createElement('p');
  status.style.marginBottom = '10px';
  status.style.color = '#94a3b8';
  status.textContent = 'Your turn (X)';
  const grid = document.createElement('div');
  grid.className = 'ttt-grid';
  stage.append(status, grid);

  let board = Array(9).fill('');
  let over = false;
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  function checkWinner(b) {
    for (const [a, c, d] of wins) {
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    return b.every(Boolean) ? 'draw' : null;
  }

  const cells = board.map((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'ttt-cell';
    btn.onclick = () => {
      if (over || board[i]) return;
      board[i] = 'X';
      btn.textContent = 'X';
      let res = checkWinner(board);
      if (res) {
        over = true;
        status.textContent = res === 'X' ? '🎉 You Win!' : "It's a Draw!";
        if (res === 'X') setScore(100);
        return;
      }
      const empty = board.map((v, idx) => v === '' ? idx : -1).filter(v => v !== -1);
      if (empty.length) {
        const ai = empty[Math.floor(Math.random() * empty.length)];
        board[ai] = 'O';
        cells[ai].textContent = 'O';
        res = checkWinner(board);
        if (res) {
          over = true;
          status.textContent = res === 'O' ? '🤖 AI Wins!' : "It's a Draw!";
        }
      }
    };
    grid.appendChild(btn);
    return btn;
  });

  return () => {};
}
