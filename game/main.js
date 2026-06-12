import { Player } from './entities/player.js'
import { move } from './systems/movement.js'
import { Playground } from './world/playground.js'
import  * as scoreboard from './rendering/scoreboard.js'
import  * as moveBombermanAnimate from './rendering/moveBomberman.js'
import  * as wall from './entities/wall.js'
import  * as bricks from './world/bricks.js'

// taille du personnage

// importation de la scoreboard
scoreboard
// importation de mures
// well

// Délimitation du terrain de jeu
const playground = document.getElementById("playground")
const playgroundParam = new Playground(playground)
playgroundParam.limit()

// Définition du personnage bomberman
const player = document.getElementById("player")
player.setAttribute("tabindex", "0");
player.focus();
moveBombermanAnimate

const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log("Nom du joueur : ", bomberman.element)
move(bomberman)
