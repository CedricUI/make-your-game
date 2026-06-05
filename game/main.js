import { Player } from './entities/player.js'

// Délimitation du terrain de jeu

const playground = document.getElementById("playground")

const playgroundLimit = {
    left : 0,
    top : 0,
    right : 600,
    bottom : 600,
}

function playgroundParam(){
    playground.style.width = `${playgroundLimit.right}px`
    playground.style.height = `${playgroundLimit.bottom}px`
}
playgroundParam()

// Définition du mouvement du bomberman
const player = document.getElementById("player")
player.setAttribute("tabindex", "0");
player.focus();

const bomberman = new Player(player, playgroundLimit.right, playgroundLimit.bottom)
bomberman.name = "Seb"
console.log(bomberman)





