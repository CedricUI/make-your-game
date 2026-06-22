import { domElement } from '../domElements.js'
import { explosion } from './explosion.js'
import { animateBomb } from '../entities/bombs.js'

let bombId = 0
const activeBombs = [] // liste des bombes en attente d'exploser

export function bomb(player){
    player.element.addEventListener("keydown", function(e){
        if (player.keys.Space === e.code) {
            getBomb(player)
        }
    })
}

function getBomb(player){
    bombId++

    const div = document.createElement('div')
    div.className = "bomb";
    div.dataset.id = `${bombId}`

    const cellSize = 80
    const playerCenterX = player.position.x + player.size / 2
    const playerCenterY = player.position.y + player.size / 2
    const col = Math.floor(playerCenterX / cellSize)
    const row = Math.floor(playerCenterY / cellSize)
    const bombX = col * cellSize + cellSize / 2
    const bombY = row * cellSize + cellSize / 2

    const playground = domElement.playground
    div.style.transform = `translate(${bombX}px, ${bombY}px) translate(-50%, -50%)`
    playground.appendChild(div)

    animateBomb(bombId)

    activeBombs.push({ id: bombId, x: bombX, y: bombY, timer: 2.5 }) // 2.5s, équivalent à ton 2500ms

    console.log("Tic tac!")
}

// appelée à chaque frame depuis gameLoop, uniquement quand le jeu n'est pas en pause
export function updateBombs(deltaTime){
    for (let i = activeBombs.length - 1; i >= 0; i--) {
        const b = activeBombs[i]
        b.timer -= deltaTime
        if (b.timer <= 0) {
            console.log("BOM!!!!")
            const el = document.querySelector(`.bomb[data-id="${b.id}"]`)
            if (el) el.remove()
            explosion(b.x, b.y)
            activeBombs.splice(i, 1)
        }
    }
}