const frameWidth = 80
const frameHeight = 80
const totalFrames = 7
const animationSpeed = 120

let currentFrame = 0
let lastAnimationTime = 0

const directionRows = {
    up: 0,
    right: 1,
    down: 2,
    left: 3
}

export function animateEnnemy(ennemy, currentTime, prevX, prevY) {
    const isMoving =
        ennemy.position.x !== prevX ||
        ennemy.position.y !== prevY

    const currentRow = directionRows[ennemy.currentDirection] ?? 0

    if (isMoving) {
        if (currentTime - lastAnimationTime > animationSpeed) {
            currentFrame++

            if (currentFrame >= totalFrames) {
                currentFrame = 0
            }

            lastAnimationTime = currentTime
        }
    } else {
        currentFrame = 0
    }

    ennemy.element.style.backgroundPosition =
        `-${currentFrame * frameWidth}px -${currentRow * frameHeight}px`
}
