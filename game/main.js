import  * as scoreboard from './rendering/scoreboard.js'
import  * as moveBombermanAnimate from './rendering/moveBomberman.js'


// importation de la scoreboard
scoreboard


// Délimitation du terrain de jeu
const playground = document.getElementById("playground")

const playgroundLimit = {
    left : 0,
    top : 0,
    right : 700,
    bottom : 700,
}
function playgroundParam(){
    playground.style.width = `${playgroundLimit.right}px`
    playground.style.height = `${playgroundLimit.bottom}px`
}
playgroundParam()

// Définition du mouvement du personnage
moveBombermanAnimate
const player = document.getElementById("player")

player.setAttribute("tabindex", "0");
player.focus();

let pers = {
    position : {x : 0, y : 0,},
    size : 80,
}

player.addEventListener("keydown", move)

function move(e){
    const gap = 10

    if(e.key === 'ArrowRight' && pers.position.x < (playgroundLimit.right - pers.size)){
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
    if(e.key === 'ArrowDown' && pers.position.y < (playgroundLimit.bottom - pers.size)){
        pers.position.y += gap 
        player.style.transform = `translate(${pers.position.x}px, ${pers.position.y}px)`
    }
}




