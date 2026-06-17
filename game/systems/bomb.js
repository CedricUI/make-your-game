import { domElement } from '../domElements.js'
import { explosion } from './explosion.js'
import {animateBomb} from '../entities/bombs.js'

let boom = false
let bombX = 0
let bombY = 0

export function bomb(player){
    player.element.addEventListener("keydown", function(e){
        if (player.keys.Space === e.code) {
            getBomb(player)
            console.log("animation dans la fonction bomb")
            animateBomb()

            // bombTimer()
        }
    })
}

// Ajoute la bombe
function getBomb(player){
    bombX = player.position.x
    bombY = player.position.y
    // Création de la div bombe
    const div = document.createElement('div')
    div.className = "bomb";
    const content = document.createTextNode("Tic! Tac!")
    div.appendChild(content)
    
    // Placement de la bombe
    const playground = domElement.playground
    div.style.transform = `translate(${bombX}px, ${bombY}px)`
    playground.appendChild(div)
    console.log("Tic tac!")
}

// Durée de la bombe 
function bombTimer(){
     setTimeout(() => {
        console.log("BOM!!!!")
        const bombClass = document.getElementsByClassName("bomb")
        console.log("bombClass : ", bombClass)
        bombClass[0].remove()
        boom = true
        if (boom) explosion(bombX, bombY)
        boom = false
    }, 5000);
}   