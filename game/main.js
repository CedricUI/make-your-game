import { Player } from './entities/player.js'
import { Playground } from './world/playground.js'

// Délimitation du terrain de jeu
const playground = document.getElementById("playground")
const playgroundParam = new Playground(playground)
playgroundParam.bottom = 400
playgroundParam.linit()

// Définition du personnage bomberman
const player = document.getElementById("player")
player.setAttribute("tabindex", "0");
player.focus();

const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log(bomberman)
console.log(bomberman.size)





