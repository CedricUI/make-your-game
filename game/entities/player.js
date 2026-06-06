// const player = document.getElementById("player")

const frameWidth = 80
const frameHeight = 80
const totalFrames = 7
const animationSpeed = 120

let currentFrame = 0
let currentRow = 2
let isMoving = false
let lastTime = 0

const directions = {
  ArrowUp: 0,
  ArrowRight: 1,
  ArrowDown: 2,
  ArrowLeft: 3,

}

function updatePlayerImage() {
  if (!player) return
  player.style.backgroundPosition = `-${currentFrame * frameWidth}px -${currentRow * frameHeight}px`
}

document.addEventListener("keydown", function(event) {
  if (directions[event.key] === undefined) return

  currentRow = directions[event.key]
  isMoving = true
})

document.addEventListener("keyup", function(event) {
  if (directions[event.key] === undefined) return

  isMoving = false
  currentFrame = 0
  updatePlayerImage()
})

function animate(time) {
  if (isMoving && time - lastTime > animationSpeed) {
    currentFrame++

    if (currentFrame >= totalFrames) {
      currentFrame = 0
    }

    updatePlayerImage()
    lastTime = time
  }

  requestAnimationFrame(animate)
}

updatePlayerImage()
requestAnimationFrame(animate)
