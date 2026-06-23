import { bricks } from '../world/bricks.js'
import { addScore, loseLife } from '../rendering/scoreboard.js'
import { endGame } from '../systems/endGame.js'

export function BreakBricks(x, y, player, ennemy) {
    for (let i = bricks.length - 1; i >= 0; i--) {
        const brick = bricks[i]
        if (collides(x, y, brick)) {
            brick.element.remove()
            bricks.splice(i, 1)
            addScore(100)
            console.log("Brique cassée !")
        }
    }
    if (player) {
        checkPlayerHit(x, y, player)
    }
    if (ennemy) {
        checkEnnemyHit(x, y, ennemy)
    }
}

function collides(x, y, obstacle) {
    const s = 150
    const overlapX = x < obstacle.x + obstacle.width && x + s > obstacle.x
    const overlapY = y < obstacle.y + obstacle.height && y + s > obstacle.y
    const sameColumn = (x + s / 2) >= obstacle.x && (x + s / 2) < obstacle.x + obstacle.width
    const sameRow    = (y + s / 2) >= obstacle.y && (y + s / 2) < obstacle.y + obstacle.height
    return (sameColumn && overlapY) || (sameRow && overlapX)
}

function checkPlayerHit(x, y, player) {
    const s = 150
    const px = player.position.x
    const py = player.position.y
    const pSize = player.size

    const overlapX = x < px + pSize && x + s > px
    const overlapY = y < py + pSize && y + s > py

    const sameColumn = (x + s / 2) >= px && (x + s / 2) < px + pSize
    const sameRow    = (y + s / 2) >= py && (y + s / 2) < py + pSize

    if ((sameColumn && overlapY) || (sameRow && overlapX)) {
        loseLife(1)
    }
}

function checkEnnemyHit(x, y, ennemy) {
    const s = 150
    const ex = ennemy.position.x
    const ey = ennemy.position.y
    const eSize = ennemy.size

    const overlapX = x < ex + eSize && x + s > ex
    const overlapY = y < ey + eSize && y + s > ey

    const sameColumn = (x + s / 2) >= ex && (x + s / 2) < ex + eSize
    const sameRow    = (y + s / 2) >= ey && (y + s / 2) < ey + eSize

    if ((sameColumn && overlapY) || (sameRow && overlapX)) {
        killEnnemy(ennemy)
    }
}

function killEnnemy(ennemy) {
    addScore(200)
    ennemy.element.remove()
    endGame("Win")
    console.log("Ennemi éliminé !")
}