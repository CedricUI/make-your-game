import { Player } from './entities/player.js'
import { Ennemy } from './entities/ennemy.js'
import { move } from './systems/movement.js'
import { EnnemyMove } from './systems/ennemyMovement.js'
import { Playground } from './world/playground.js'
import * as scoreboard from './rendering/scoreboard.js'

import { animatePlayer } from './rendering/moveBomberman.js'

import { animateEnnemy } from './rendering/moveEnnemy.js'
import * as wall from './world/wall.js'
import * as bricks from './world/bricks.js'
import { bomb as bombControl, updateBombs } from './systems/bomb.js'
import { updateBombAnimations } from './entities/bombs.js'
import { domElement } from './domElements.js'
import { createFpsCounter } from './rendering/fpsCounter.js'
import { initPauseMenu, isGamePaused } from './systems/pause.js'
import { updateTimer } from './rendering/scoreboard.js'


// importation de la scoreboard
scoreboard

// importation des murs et briques
wall
bricks

// Délimitation du terrain de jeu
const playground = domElement.playground
const playgroundParam = new Playground(playground)
playgroundParam.limit()

// Définition du personnage Bomberman
const player = domElement.player
player.setAttribute("tabindex", "0")
player.focus()
const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log("Nom du joueur : ", bomberman.name)

// Gestion des bombes
bombControl(bomberman)

// Définition de l'ennemi
const ennemy = domElement.ennemy
const ennemys = new Ennemy(ennemy, 1, playgroundParam.right, playgroundParam.bottom)

// Compteur FPS
const fpsCounter = createFpsCounter()

// Delta time pour normaliser le déplacement
let lastTime = performance.now()

// Menu pause
initPauseMenu(bomberman)
document.addEventListener("click", (event) => {
    const pauseMenu = document.getElementById("pause-menu")

    if (isGamePaused()) return
    if (player.contains(event.target)) return
    if (pauseMenu && pauseMenu.contains(event.target)) return

    player.focus()
})

function gameLoop(currentTime) {
    const deltaTime = (currentTime - lastTime) / 1000
    lastTime = currentTime
    if (!isGamePaused()) {
        move(bomberman, deltaTime)
        animatePlayer(currentTime)
        const prevX = ennemys.position.x
        const prevY = ennemys.position.y
        EnnemyMove(ennemys, deltaTime)
        animateEnnemy(ennemys, currentTime, prevX, prevY)
        updateBombs(deltaTime, bomberman, ennemys)
        updateBombAnimations(deltaTime)

        updateTimer(deltaTime);

        fpsCounter.update()

    }
    requestAnimationFrame(gameLoop)
}
requestAnimationFrame(gameLoop)
