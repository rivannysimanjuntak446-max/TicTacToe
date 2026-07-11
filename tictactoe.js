let playerO ="O";
let playerx ="X";
let currPlayer = playerO;


let gameboard =["","","","","","","","",""];
let gameCell;

let winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

window.onload = function(){
    gameCell = document.getElementsByClassName("game-cell");
    for (let cell of gameCell) {
        cell.addEventListener("click",placeCell);
    }
}

function placeCell() {

     const index = parseInt(this.getAttribute("data-cell-index"));
     if (gameboard[index]!="") {
        return;
     }
  
    this.innerText = currPlayer;
    gameboard[index] = currPlayer;

    currPlayer = (currPlayer == playerO) ? playerx : playerO;



    checkwinner();
}

function checkwinner() {
    for (let winCondition of winningConditions) {
        let a = gameboard[winCondition[0]];
        let b = gameboard[winCondition[1]];
        let c = gameboard[winCondition[2]];

      
        if (a == b && b== c && a !=""){

            for (let i = 0; i < gameboard.length; i++){
                if (winCondition.includes(i)){
                    gameCell[i].classList.add("winning-game-cell");
                }
            }
        }
    }

}