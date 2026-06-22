const bombFrames = [
    { x: 0, y: 0 },
    { x: -75.5, y: 0 },
    { x: -151, y: 0 },
    { x: -224.6, y: 0 },
    { x: 0.2, y: -83 },
    { x: -76.2, y: -83 },
    { x: -151.5, y: -83 },
    { x: -225.4, y: -83 },
    { x: 0, y: -158 },
    { x: -78, y: -158 },
    { x: -152, y: -158 },
    { x: -227, y: -158 },
    { x: -2, y: -227 },
    { x: -80, y: -227 },
    { x: -154, y: -227 },
    { x: -228, y: -227 },
]
const bombAnimationSpeed = 0.25 // 250ms en secondes, pour matcher deltaTime

const activeAnimations = new Map() // bombId -> { element, currentFrame, elapsed }

export function animateBomb(bombId) {
    const bomb = document.querySelector(`[data-id="${bombId}"]`)
    if (!bomb) {
        console.log("Erreur : la div .bomb n'existe pas")
        return
    }
    bomb.style.backgroundPosition = `${bombFrames[0].x}px ${bombFrames[0].y}px`
    activeAnimations.set(bombId, { element: bomb, currentFrame: 0, elapsed: 0 })
}

// appelée à chaque frame depuis gameLoop, uniquement quand le jeu n'est pas en pause
export function updateBombAnimations(deltaTime) {
    for (const [bombId, anim] of activeAnimations) {
        anim.elapsed += deltaTime
        if (anim.elapsed >= bombAnimationSpeed) {
            anim.elapsed = 0
            anim.currentFrame++
            if (anim.currentFrame >= bombFrames.length) {
                activeAnimations.delete(bombId)
                continue
            }
            const frame = bombFrames[anim.currentFrame]
            anim.element.style.backgroundPosition = `${frame.x}px ${frame.y}px`
        }
    }
}