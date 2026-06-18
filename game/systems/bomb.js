import { domElement } from '../domElements.js'
import { explosion } from './explosion.js'
import {animateBomb} from '../entities/bombs.js'

let boom = false
let bombX = 0
let bombY = 0
let bombId = 0

export function bomb(player){
    player.element.addEventListener("keydown", function(e){
        if (player.keys.Space === e.code) {
            getBomb(player)
            bombTimer()
        }
    })
}

// Ajoute la bombe
function getBomb(player){
    
    bombId++
    
    // Création de la div bombe
    const div = document.createElement('div')
    div.className = "bomb";
    div.dataset.id = `${bombId}`
    
    // Placement de la bombe
    const cellSize = 80

    // centre réel du joueur, pas son coin haut-gauche
    const playerCenterX = player.position.x + player.size / 2
    const playerCenterY = player.position.y + player.size / 2

    const col = Math.floor(playerCenterX / cellSize)
    const row = Math.floor(playerCenterY / cellSize)

    bombX = col * cellSize + cellSize / 2
    bombY = row * cellSize + cellSize / 2

    const playground = domElement.playground
    div.style.transform = `translate(${bombX}px, ${bombY}px) translate(-50%, -50%)`
    playground.appendChild(div)
    
    animateBomb(bombId)
    
    console.log("Tic tac!")
}    

// Durée de la bombe 
function bombTimer(){
    const x = bombX
    const y = bombY
     setTimeout(() => {
        console.log("BOM!!!!")
        const bombClass = document.getElementsByClassName("bomb")
            
        boom = true
        if (boom) explosion(x, y)
            boom = false
    }, 2500);
}   
