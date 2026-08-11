let xTurn = true;
let board = ['','','','','','','','',''];
const cells = document.querySelectorAll('.cell');
const winCombos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

cells.forEach(cell => {
    cell.addEventListener('click', handleClick, {once: true});
});

function handleClick(e) {
    const cell = e.target;
    const index = cell.dataset.cellIndex;
    const currentClass = xTurn? 'x' : 'o';
    cell.classList.add(currentClass);
    board[index] = currentClass;
    
    if (checkWin(currentClass)) {
        document.querySelector('[data-winning-message-text]').innerText = `${currentClass.toUpperCase()} Wins!`;
        document.getElementById('winningMessage').classList.add('show');
    } else if (board.every(c => c!== '')) {
        document.querySelector('[data-winning-message-text]').innerText = `Draw!`;
        document.getElementById('winningMessage').classList.add('show');
    } else {
        xTurn =!xTurn;
    }
}

function checkWin(classTurn) {
    return winCombos.some(combo => {
        return combo.every(index => board[index] === classTurn);
    });
}

document.getElementById('restartButton').addEventListener('click', () => location.reload());