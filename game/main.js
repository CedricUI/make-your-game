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

// Boucle de déplacement fluide
function update() {
    const speed = 1

    // on déplace l'intermédiaire de la div par le speed
    if (keys.ArrowRight && pers.position.x < playgroundLimit.right - pers.size - 15) {
        pers.position.x += speed
    }
    if (keys.ArrowLeft && pers.position.x > 0) {
        pers.position.x -= speed
    }
    if (keys.ArrowUp && pers.position.y > 0) {
        pers.position.y -= speed
    }
    if (keys.ArrowDown && pers.position.y < playgroundLimit.bottom - pers.size - 15) {
        pers.position.y += speed
    }

    // on change la taille du joueur par playerScale puis on le déplace de ca position / ca taille
    player.style.transform = `scale(${playerScale}) translate(${pers.position.x / playerScale}px, ${pers.position.y / playerScale}px)`

    requestAnimationFrame(update)
}

update()
