import { walls } from '../entities/wall.js'

function collides(ennemy, wall) {

    return (
        // ennemy n'est pas complètement à droite du mur
        ennemy.position.x +15 < wall.x + wall.width &&
        // ennemy n'est pas complètement à gauche du mur
        ennemy.position.x + ennemy.size -15 > wall.x &&
        // ennemy n'est pas complètement en dessous du mur
        ennemy.position.y +15 < wall.y + wall.height &&
        // ennemy n'est pas complètement au dessus du mur
        ennemy.position.y + ennemy.size -15 > wall.y
    )
}

function isBlocked(ennemy) {
    return walls.some(wall => collides(ennemy, wall))
}

export function EnnemyMove(ennemy) {
    const prevX = ennemy.position.x
    const prevY = ennemy.position.y

    if (ennemy.keys.ArrowRight && ennemy.position.x < ennemy.right - ennemy.size -7){
        ennemy.position.x += ennemy.speed
    }

    if (ennemy.keys.ArrowLeft && ennemy.position.x > -15){
        ennemy.position.x -= ennemy.speed
    }

    // Rollback X seul si collision sur l'axe horizontal
    if (isBlocked(ennemy)) {
        ennemy.position.x = prevX
    }

    if (ennemy.keys.ArrowUp && ennemy.position.y > -15){
        ennemy.position.y -= ennemy.speed
    }

    if (ennemy.keys.ArrowDown && ennemy.position.y < ennemy.bottom - ennemy.size -10)
        ennemy.position.y += ennemy.speed

    // Rollback Y seul si collision sur l'axe vertical
    if (isBlocked(ennemy)) {
        ennemy.position.y = prevY
    }

    ennemy.element.style.transform = `translate(${ennemy.position.x}px, ${ennemy.position.y}px)`

    requestAnimationFrame(EnnemyMove.bind(null, ennemy))
}