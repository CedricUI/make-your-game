// import * as walls from '../entities/wall.js'


// // --- LISTE DES MURS ---
// const walls = [
//     // Exemple : un petit bloc 10x10 au centre
//     { x: 50, y: 50, width: 50, height: 50 },
//     { x: 150, y: 50, width: 50, height: 50 },
//     { x: 250, y: 50, width: 50, height: 50 },
//     { x: 350, y: 50, width: 50, height: 50 },

//     { x: 50, y: 150, width: 50, height: 50 },
//     { x: 150, y: 150, width: 50, height: 50 },
//     { x: 250, y: 150, width: 50, height: 50 },
//     { x: 350, y: 150, width: 50, height: 50 },

//     { x: 50, y: 250, width: 50, height: 50 },
//     { x: 150, y: 250, width: 50, height: 50 },
//     { x: 250, y: 250, width: 50, height: 50 },
//     { x: 350, y: 250, width: 50, height: 50 },

//     { x: 50, y: 350, width: 50, height: 50 },
//     { x: 150, y: 350, width: 50, height: 50 },
//     { x: 250, y: 350, width: 50, height: 50 },
//     { x: 350, y: 350, width: 50, height: 50 },
// ]

// // --- GÉNÉRATION DES MURS DANS LE DOM ---
// walls.forEach(w => {
//     const el = document.createElement("div")
//     el.className = "wall"
//     el.style.left = w.x + "px"
//     el.style.top = w.y + "px"
//     el.style.width = w.width + "px"
//     el.style.height = w.height + "px"
//     playground.appendChild(el)
// })

// export function collides(position, wall, size) {
//     return (
//         position.x < wall.x + wall.width &&
//         position.x + size > wall.x &&
//         position.y < wall.y + wall.height &&
//         position.y + size > wall.y
//     )
// }

import { walls } from '../world/wall.js'
import { bricks } from '../world/bricks.js'

function collides(player, obstacle) {
    return (
        player.position.x + 15             < obstacle.x + obstacle.width  &&
        player.position.x + player.size -15 > obstacle.x                  &&
        player.position.y + 15             < obstacle.y + obstacle.height &&
        player.position.y + player.size -15 > obstacle.y
    )
}

function isBlocked(player) {
    return (
        walls.some(w => collides(player, w)) ||
        bricks.some(b => collides(player, b))
    )
}

export function move(player, deltaTime) {
    const prevX = player.position.x
    const prevY = player.position.y
    const distance = player.speed * deltaTime * 60 // voir note plus bas

    if (player.keys.ArrowRight && player.position.x < player.right - player.size - 7)
        player.position.x += distance
    if (player.keys.ArrowLeft && player.position.x > -15)
        player.position.x -= distance
    if (isBlocked(player)) {
        player.position.x = prevX
    }
    if (player.keys.ArrowUp && player.position.y > -15)
        player.position.y -= distance
    if (player.keys.ArrowDown && player.position.y < player.bottom - player.size - 10)
        player.position.y += distance
    if (isBlocked(player)) {
        player.position.y = prevY
    }
    player.element.style.transform = `translate(${player.position.x}px, ${player.position.y}px)`
}