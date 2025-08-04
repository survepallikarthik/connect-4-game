const ROWS = 6;
const COLS = 7;
let board = [];
let currentPlayer = 'red';
let gameOver = false;

const boardDiv = document.getElementById('board');
const statusDiv = document.getElementById('status');

// Initialize board
function createBoard() {
  boardDiv.innerHTML = '';
  board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener('click', () => dropDisc(c));
      boardDiv.appendChild(cell);
    }
  }
  updateStatus();
}

function dropDisc(col) {
  if (gameOver) return;

  for (let row = ROWS - 1; row >= 0; row--) {
    if (!board[row][col]) {
      board[row][col] = currentPlayer;
      updateCell(row, col);
      if (checkWinner(row, col)) {
        statusDiv.textContent = `🎉 Player ${currentPlayer === 'red' ? '1 (Red)' : '2 (Yellow)'} Wins!`;
        gameOver = true;
        return;
      }
      currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red';
      updateStatus();
      return;
    }
  }
}

function updateCell(row, col) {
  const cell = boardDiv.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  cell.classList.add(currentPlayer);
}

function updateStatus() {
  statusDiv.textContent = `Player ${currentPlayer === 'red' ? '1' : '2'}'s Turn (${currentPlayer.charAt(0).toUpperCase() + currentPlayer.slice(1)})`;
}

function checkWinner(row, col) {
  const directions = [
    [[0, 1], [0, -1]],     // Horizontal
    [[1, 0], [-1, 0]],     // Vertical
    [[1, 1], [-1, -1]],    // Diagonal \
    [[1, -1], [-1, 1]],    // Diagonal /
  ];

  for (let dir of directions) {
    let count = 1;
    for (let [dx, dy] of dir) {
      let r = row + dx;
      let c = col + dy;
      while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === currentPlayer) {
        count++;
        r += dx;
        c += dy;
      }
    }
    if (count >= 4) return true;
  }

  return false;
}

function resetGame() {
  currentPlayer = 'red';
  gameOver = false;
  createBoard();
}

createBoard();
