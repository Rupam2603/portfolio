/* Tic-tac-toe
   The opponent is the minimax search from my tic-tac-toe project,
   with a counter added so the page can show how much it checked. */
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];
const THINK_MS = 450;
const MARKS = {
  X: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 24 76 76M76 24 24 76"/></svg>',
  O: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="28"/></svg>',
};

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const countEl = document.getElementById('count');
const levelButtons = document.querySelectorAll('[data-level]');

let board = Array(9).fill(null);
let level = 'impossible';
let playing = true;
let thinking = null; // timer id while the computer is "thinking"
let checked = 0;

const cells = board.map((_, i) => {
  const cell = document.createElement('button');
  cell.type = 'button';
  cell.className = 'cell';
  cell.addEventListener('click', () => {
    if (!playing || thinking || board[i]) return;
    move(i, 'X');
    if (playing) reply();
  });
  boardEl.append(cell);
  return cell;
});

function label(i) {
  const place = `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`;
  cells[i].setAttribute('aria-label', `${place}, ${board[i] || 'empty'}`);
}

function result(state) {
  const line = LINES.find(([a, b, c]) => state[a] && state[a] === state[b] && state[a] === state[c]);
  if (line) return { winner: state[line[0]], line };
  return state.includes(null) ? null : { winner: null, line: [] };
}

function move(i, player) {
  board[i] = player;
  cells[i].innerHTML = MARKS[player];
  cells[i].setAttribute('aria-disabled', 'true');
  label(i);

  const end = result(board);
  if (!end) return;
  playing = false;
  end.line.forEach((n) => cells[n].classList.add('won'));
  cells.forEach((cell) => cell.setAttribute('aria-disabled', 'true'));
  if (end.winner === 'X') statusEl.textContent = 'You win.';
  else if (end.winner === 'O') statusEl.textContent = 'The computer wins.';
  else statusEl.textContent = level === 'impossible' ? 'A draw. That is as good as it gets.' : 'A draw.';
}

function reply() {
  statusEl.textContent = 'Thinking…';
  thinking = setTimeout(() => {
    thinking = null;
    if (level === 'easy') {
      const free = board.flatMap((v, i) => (v ? [] : i));
      move(free[Math.floor(Math.random() * free.length)], 'O');
    } else {
      checked = 0;
      const best = bestMove();
      countEl.textContent = `It checked ${checked.toLocaleString('en')} ${checked === 1 ? 'position' : 'positions'} for that move.`;
      move(best, 'O');
    }
    if (playing) statusEl.textContent = 'Your move.';
  }, THINK_MS);
}

function bestMove() {
  let bestScore = -Infinity;
  let best = null;
  for (let i = 0; i < 9; i++) {
    if (board[i]) continue;
    board[i] = 'O';
    const score = minimax(board, 0, false);
    board[i] = null;
    if (score > bestScore) { bestScore = score; best = i; }
  }
  return best;
}

function minimax(state, depth, maximizing) {
  checked++;
  const end = result(state);
  if (end) {
    if (!end.winner) return 0;
    return end.winner === 'O' ? 10 - depth : depth - 10; // prefer quick wins, slow losses
  }
  let best = maximizing ? -Infinity : Infinity;
  for (let i = 0; i < 9; i++) {
    if (state[i]) continue;
    state[i] = maximizing ? 'O' : 'X';
    const score = minimax(state, depth + 1, !maximizing);
    state[i] = null;
    best = maximizing ? Math.max(best, score) : Math.min(best, score);
  }
  return best;
}

function restart() {
  clearTimeout(thinking);
  thinking = null;
  board = Array(9).fill(null);
  playing = true;
  cells.forEach((cell, i) => {
    cell.innerHTML = '';
    cell.className = 'cell';
    cell.removeAttribute('aria-disabled');
    label(i);
  });
  statusEl.textContent = 'Your move.';
  countEl.textContent = 'You are X and you go first.';
}

levelButtons.forEach((button) => button.addEventListener('click', () => {
  level = button.dataset.level;
  levelButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  restart();
}));
document.getElementById('restart').addEventListener('click', restart);
restart();

/* Contact
   This is a static site with no mail server, so the form writes the email
   and hands it to the visitor's own email app. It never claims to have sent. */
const EMAIL = 'dasrupam942@gmail.com';
const form = document.getElementById('contactForm');
const message = form.elements.message;
const formStatus = document.getElementById('formStatus');
const copyButton = document.getElementById('copy');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = message.value.trim();
  message.setAttribute('aria-invalid', String(!text));
  if (!text) {
    formStatus.textContent = 'Write a few words about the project first.';
    message.focus();
    return;
  }
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(text)}`;
  formStatus.textContent = 'Your email app should open with this message. If it does not, use the address below.';
});
message.addEventListener('input', () => {
  if (message.getAttribute('aria-invalid') !== 'true') return;
  message.setAttribute('aria-invalid', 'false');
  formStatus.textContent = '';
});

if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyButton.textContent = 'Copied';
    } catch {
      copyButton.textContent = 'Could not copy';
    }
    setTimeout(() => { copyButton.textContent = 'Copy'; }, 2500);
  });
}

/* Phone menu: close after choosing a link, on Escape, or on a tap outside */
const menu = document.querySelector('.menu');
menu.addEventListener('click', (event) => { if (event.target.closest('a')) menu.open = false; });
document.addEventListener('click', (event) => { if (!menu.contains(event.target)) menu.open = false; });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});

/* The light in the opening grid follows a mouse */
const hero = document.querySelector('.hero');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
hero.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || calm.matches || frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--x', `${event.clientX - box.left}px`);
    hero.style.setProperty('--y', `${event.clientY - box.top}px`);
    hero.classList.add('lit');
  });
});
hero.addEventListener('pointerleave', () => hero.classList.remove('lit'));
