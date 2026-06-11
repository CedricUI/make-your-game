import { Player } from './entities/player.js'
import { move } from './systems/movement.js'
import { Playground } from './world/playground.js'
import  * as scoreboard from './rendering/scoreboard.js'
import  * as moveBombermanAnimate from './rendering/moveBomberman.js'

// taille du personnage
const playerScale = 0.6
// importation de la scoreboard
scoreboard
// importation de mures
// well

// Délimitation du terrain de jeu
const playground = document.getElementById("playground")
const playgroundParam = new Playground(playground)
playgroundParam.bottom = 800
playgroundParam.right = 800
playgroundParam.linit()

// Définition du personnage bomberman
const player = document.getElementById("player")
player.setAttribute("tabindex", "0");
player.focus();
moveBombermanAnimate

const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log("Nom du joueur : ", bomberman.element)
move(bomberman)
