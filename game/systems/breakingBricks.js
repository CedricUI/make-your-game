import { bricks } from '../world/bricks.js'

export function BreakBricks(x, y) {
    for (let i = bricks.length - 1; i >= 0; i--) {
        const brick = bricks[i]
        if (collides(x, y, brick)) {
            brick.element.remove()
            bricks.splice(i, 1)
            console.log("Brique cassée !")
        }
    }
}

function collides(x, y, obstacle) {
    const s = 100

    // chevauchement classique sur chaque axe
    const overlapX = x < obstacle.x + obstacle.width && x + s > obstacle.x
    const overlapY = y < obstacle.y + obstacle.height && y + s > obstacle.y

    // alignement avec le centre de l'impact (même colonne / même ligne)
    const sameColumn = (x + s / 2) >= obstacle.x && (x + s / 2) < obstacle.x + obstacle.width
    const sameRow    = (y + s / 2) >= obstacle.y && (y + s / 2) < obstacle.y + obstacle.height

    // croix = (même colonne ET chevauchement vertical) OU (même ligne ET chevauchement horizontal)
    return (sameColumn && overlapY) || (sameRow && overlapX)
}