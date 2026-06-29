import { isGamePaused } from '../systems/pause.js'

const frameWidth = 80
const frameHeight = 80
const totalFrames = 7
const animationSpeed = 120
let currentFrame = 0
let currentRow = 2
let isMoving = false
let lastFrameTime = 0

const directions = {
  ArrowUp: 0,
  ArrowRight: 1,
  ArrowDown: 2,
  ArrowLeft: 3,
}

// On garde la trace de toutes les touches de direction actuellement enfoncées
const pressedKeys = new Set()

function updatePlayerImage() {
  if (!player) return
  player.style.backgroundPosition = `-${currentFrame * frameWidth}px -${currentRow * frameHeight}px`
}

export function resetPlayerAnimation() {
  pressedKeys.clear()
  isMoving = false
  currentFrame = 0
  updatePlayerImage()
}

document.addEventListener("keydown", function (event) {
  if (isGamePaused()) return
  if (directions[event.key] === undefined) return
  pressedKeys.add(event.key)
  currentRow = directions[event.key] // la touche la plus récemment pressée pilote l'animation
  isMoving = true
})

document.addEventListener("keyup", function (event) {
  if (isGamePaused()) return
  if (directions[event.key] === undefined) return
  pressedKeys.delete(event.key)

  if (pressedKeys.size === 0) {
    // plus aucune touche de direction enfoncée : on arrête vraiment l'animation
    isMoving = false
    currentFrame = 0
    updatePlayerImage()
  } else {
    // il reste une autre touche enfoncée : on bascule l'animation sur celle-ci
    const remainingKey = Array.from(pressedKeys).pop()
    currentRow = directions[remainingKey]
  }
})

// Exportée pour être appelée depuis gameLoop avec le currentTime de la boucle principale
export function animatePlayer(currentTime) {
  if (isGamePaused()) {
    resetPlayerAnimation()
    return
  }

  if (isMoving && currentTime - lastFrameTime > animationSpeed) {
    currentFrame++
    if (currentFrame >= totalFrames) {
      currentFrame = 0
    }
    updatePlayerImage()
    lastFrameTime = currentTime
  }
}

updatePlayerImage()
