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
    bombX = player.position.x
    bombY = player.position.y
    
    bombId++
    
    // Création de la div bombe
    const div = document.createElement('div')
    div.className = "bomb";
    div.dataset.id = `${bombId}`
    
    // Placement de la bombe
    const playground = domElement.playground
    div.style.transform = `translate(${bombX}px, ${bombY}px)`
    playground.appendChild(div)
    
    animateBomb(bombId)
    
    console.log("Tic tac!")
}    

// Durée de la bombe 
function bombTimer(){
    setTimeout(() => {
        console.log("BOM!!!!")
        const bombClass = document.getElementsByClassName("bomb")
            
        boom = true
        if (boom) explosion(bombX, bombY)
            boom = false
        
    }, 2500);
}   
