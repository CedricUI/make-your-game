const gameBoard = document.getElementById("game-board");

const rows = 13;
const cols = 13;

for (let i = 0; i < rows * cols; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell);
}
// Délimitation du terrain de jeu

const playground = document.getElementById("playground")

const playgroundLimit = {
    left : 0,
    top : 0,
    right : 400,
    bottom : 400,
}

function playgroundParam(){
    playground.style.width = `${playgroundLimit.right}px`
    playground.style.height = `${playgroundLimit.bottom}px`
}

// Définition du mouvement du personnage

const player = document.getElementById("player")

player.setAttribute("tabindex", "0");
player.focus();


let pers = {
    position : {x : 0, y : 0,},
    size : 20,
}

player.addEventListener("keydown", move)

function move(e){
    const gap = 10

    if(e.key === 'ArrowRight' && pers.position.x < (playgroundLimit.right - gap)){
        pers.position.x += gap 
        player.style.transform = `translate(${pers.position.x}px, ${pers.position.y}px)`
    }
    if(e.key === 'ArrowLeft'&& pers.position.x > 0){
        pers.position.x  -= gap 
        player.style.transform = `translate(${pers.position.x}px, ${pers.position.y}px)`
    }
    if(e.key === 'ArrowUp' && pers.position.y > 0){
        pers.position.y -= gap 
        player.style.transform = `translate(${pers.position.x}px, ${pers.position.y}px)`
    }
    if(e.key === 'ArrowDown' && pers.position.y < (playgroundLimit.bottom - gap)){
        pers.position.y += gap 
        player.style.transform = `translate(${pers.position.x}px, ${pers.position.y}px)`
    }
}
// Création du plateau de jeu
const gameBoard = document.getElementById("game-board");

const rows = 13;
const cols = 13;

for (let i = 0; i < rows * cols; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell);
}

