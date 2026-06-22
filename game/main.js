import { Player } from './entities/player.js'
import { Ennemy } from './entities/ennemy.js'
import { move } from './systems/movement.js'
import { EnnemyMove} from './systems/ennemyMovement.js'
import { Playground } from './world/playground.js'
import  * as scoreboard from './rendering/scoreboard.js'
import  * as moveBombermanAnimate from './rendering/moveBomberman.js'
import { animateEnnemy } from './rendering/moveEnnemy.js'
import  * as wall from './world/wall.js'
import  * as bricks from './world/bricks.js'
import { bomb as bombControl } from './systems/bomb.js'
import { domElement } from './domElements.js'
import { createFpsCounter } from './rendering/fpsCounter.js'

// import  * as animateBombs from './entities/bombs.js'
// taille du personnage
// importation de la scoreboard
scoreboard
// importation de mures
// well

// Délimitation du terrain de jeu
// récupère l'id playground dans l'objet domElement
// crée un objet Playground qui vas modifier la taille du terrain grace a la fonction limit
const playground = domElement.playground
const playgroundParam = new Playground(playground)
playgroundParam.limit()

// Définition du personnage bomberman
const player = domElement.player
player.setAttribute("tabindex", "0");
player.focus();
moveBombermanAnimate



const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log("Nom du joueur : ", bomberman.name)
bombControl(bomberman)

const ennemy = domElement.ennemy
const ennemys = new Ennemy(ennemy, 1, playgroundParam.right, playgroundParam.bottom)

const fpsCounter = createFpsCounter()

// on calcule le delta pour normaliser le déplacement du personage
let lastTime = performance.now()

function gameLoop(currentTime) {
    const deltaTime = (currentTime - lastTime) / 1000 // en secondes
    lastTime = currentTime

    move(bomberman, deltaTime)
    const prevX = ennemys.position.x
    const prevY = ennemys.position.y
    EnnemyMove(ennemys, deltaTime)
    animateEnnemy(ennemys, currentTime, prevX, prevY)
    fpsCounter.update()
    requestAnimationFrame(gameLoop)
}
requestAnimationFrame(gameLoop)
