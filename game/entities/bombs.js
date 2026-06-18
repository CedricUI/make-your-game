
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

const bombAnimationSpeed = 250

export function animateBomb(bombId) {

  const bomb = document.querySelector(`[data-id="${bombId}"]`)

  if (!bomb) {
    console.log("Erreur : la div .bomb n'existe pas")
    return
  }
  
  let currentFrame = 0
  
  function updateBombFrame() {
    
    const frame = bombFrames[currentFrame]
    bomb.style.backgroundPosition = `${frame.x}px ${frame.y}px`

    currentFrame++

    if (currentFrame >= bombFrames.length) {
      currentFrame = 0
      bomb.remove()
      clearInterval(animation)
    }
  }

  updateBombFrame()
  const animation = setInterval(updateBombFrame, bombAnimationSpeed)

}