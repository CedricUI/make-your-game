import { Player } from './entities/player.js'
import { Playground } from './world/playground.js'
import  * as scoreboard from './rendering/scoreboard.js'
import  * as moveBombermanAnimate from './rendering/moveBomberman.js'
import { update } from './systems/movement.js'

// taille du personnage
const playerScale = 0.6
// importation de la scoreboard
scoreboard
// importation de mures
// well

// Délimitation du terrain de jeu
const playground = document.getElementById("playground")
const playgroundParam = new Playground(playground)
playgroundParam.bottom = 800
playgroundParam.right = 800
playgroundParam.linit()

// Définition du personnage bomberman
const player = document.getElementById("player")
player.setAttribute("tabindex", "0");
player.focus();
moveBombermanAnimate

const bomberman = new Player(player, playgroundParam.right, playgroundParam.bottom)
bomberman.name = "Seb"
console.log("Nom du joueur : ", bomberman.element)

// Système de touches
// const keys = {
//     ArrowUp: false,
//     ArrowDown: false,
//     ArrowLeft: false,
//     ArrowRight: false
// }

// attend qu'une touche soit appuyé et si elle correspond a l'une des touches de keys elle met cette touche a true
// est appelé avant les RAF
// document.addEventListener("keydown", e => {
//     if (keys[e.key] !== undefined) keys[e.key] = true
// })

// document.addEventListener("keyup", e => {
//     if (keys[e.key] !== undefined) keys[e.key] = false
// })

// bomberman.size = 80 * playerScale


// function collides(bomberman, wall) {
//     return (
//         bomberman.position.x < wall.x + wall.width &&
//         bomberman.position.x + bomberman.size > wall.x &&
//         bomberman.position.y < wall.y + wall.height &&
//         bomberman.position.y + bomberman.size > wall.y
//     )
// }

// Boucle de déplacement fluide
// function update() {
//     const speed = 1
    
//     // Sauvegarde la position actuelle
//     let newX = bomberman.position.x
//     let newY = bomberman.position.y
    
//     // Calcule la nouvelle position souhaitée
//     if (keys.ArrowRight) newX += speed
//     if (keys.ArrowLeft)  newX -= speed
//     if (keys.ArrowUp)    newY -= speed
//     if (keys.ArrowDown)  newY += speed
    
//     // Clamp aux bords du terrain
//     newX = Math.max(0, Math.min(newX, playgroundParam.right  - bomberman.size - 15))
//     newY = Math.max(0, Math.min(newY, playgroundParam.bottom - bomberman.size - 15))
    
//     // Hitbox du joueur à la nouvelle position
//     const playerBox = { x: newX, y: newY, size: bomberman.size }
    
//     // Test collision axe X séparément
//     const boxX = { x: newX, y: bomberman.position.y, size: bomberman.size }
//     if (!walls.some(w => collides(boxX, w))) {
//         bomberman.position.x = newX
//     }
    
//     // Test collision axe Y séparément
//     const boxY = { x: bomberman.position.x, y: newY, size: bomberman.size }
//     if (!walls.some(w => collides(boxY, w))) {
//         bomberman.position.y = newY
//     }
    
//     player.style.transform = `translate(${bomberman.position.x}px, ${bomberman.position.y}px) scale(${playerScale})`
//     requestAnimationFrame(update)
// }
update(bomberman.keys, bomberman.speed, bomberman.size, bomberman.right, bomberman.bottom, bomberman.position.x, bomberman.position.y, bomberman.element)
