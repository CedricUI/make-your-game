import { Player } from './entities/player.js'
import { Playground } from './world/playground.js'
import  * as scoreboard from './rendering/scoreboard.js'
import  * as moveBombermanAnimate from './rendering/moveBomberman.js'

// importation de la scoreboard
scoreboard

// Délimitation du terrain de jeu
const playground = document.getElementById("playground")
const playgroundParam = new Playground(playground)
playgroundParam.bottom = 800
playgroundParam.right = 700
playgroundParam.linit()

// Définition du personnage bomberman
moveBombermanAnimate
const player = document.getElementById("player")
player.setAttribute("tabindex", "0");
player.focus();

const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log("Nom du joueur : ", bomberman.name)




