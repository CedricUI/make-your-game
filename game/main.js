// taille du personnage
const playerScale = 0.6

// Délimitation du terrain de jeu
const playground = document.getElementById("playground")

// Définition du joueur
const player = document.getElementById("player")
player.setAttribute("tabindex", "0")
player.focus()

// Système de touches
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
}

// attend qu'une touche soit appuyé et si elle correspond a l'une des touches de keys elle met cette touche a true
// est appelé avant les RAF
document.addEventListener("keydown", e => {
    if (keys[e.key] !== undefined) keys[e.key] = true
})

document.addEventListener("keyup", e => {
    if (keys[e.key] !== undefined) keys[e.key] = false
})

// Limites du terrain
const playgroundLimit = {
    left: 0,
    top: 0,
    right: 500,
    bottom: 500,
}

// modifie les limites de la map
function playgroundParam() {
    playground.style.width = `${playgroundLimit.right}px`
    playground.style.height = `${playgroundLimit.bottom}px`
}
playgroundParam()

// Position du personnage
let pers = {
    position: { x: 0, y: 0 },
    size: 80 * playerScale, // hitbox cohérente
}

function collides(player, wall) {
    return (
        player.x < wall.x + wall.width &&
        player.x + player.size > wall.x &&
        player.y < wall.y + wall.height &&
        player.y + player.size > wall.y
    )
}

// Boucle de déplacement fluide
function update() {
    const speed = 1

    // Sauvegarde la position actuelle
    let newX = pers.position.x
    let newY = pers.position.y

    // Calcule la nouvelle position souhaitée
    if (keys.ArrowRight) newX += speed
    if (keys.ArrowLeft)  newX -= speed
    if (keys.ArrowUp)    newY -= speed
    if (keys.ArrowDown)  newY += speed

    // Clamp aux bords du terrain
    newX = Math.max(0, Math.min(newX, playgroundLimit.right  - pers.size - 15))
    newY = Math.max(0, Math.min(newY, playgroundLimit.bottom - pers.size - 15))

    // Hitbox du joueur à la nouvelle position
    const playerBox = { x: newX, y: newY, size: pers.size }

    // Test collision axe X séparément
    const boxX = { x: newX, y: pers.position.y, size: pers.size }
    if (!walls.some(w => collides(boxX, w))) {
        pers.position.x = newX
    }

    // Test collision axe Y séparément
    const boxY = { x: pers.position.x, y: newY, size: pers.size }
    if (!walls.some(w => collides(boxY, w))) {
        pers.position.y = newY
    }

    player.style.transform = `translate(${pers.position.x}px, ${pers.position.y}px) scale(${playerScale})`
    requestAnimationFrame(update)
}

update()
