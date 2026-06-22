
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