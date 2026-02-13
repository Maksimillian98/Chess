const board = document.getElementById('board');

for (let row = 8; row >= 1; row--){
    const tr = document.createElement('tr');
    for (let col = 0; col < 8; col++){
        const td = document.createElement('td');
        const letter = String.fromCharCode(97 + col);
        td.id = `${letter}${row}`;
        td.className = (row + col) % 2 === 0 ? 'white' : 'black'; 
        tr.appendChild(td);
    }
    board.appendChild(tr);
}



let boardState = [
     new Array(8).fill(null),
     new Array(8).fill(null),
     new Array(8).fill(null),
     new Array(8).fill(null), 
     new Array(8).fill(null), 
     new Array(8).fill(null), 
     new Array(8).fill(null), 
     new Array(8).fill(null)
]