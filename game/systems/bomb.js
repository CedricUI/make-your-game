import { domElement } from '../domElements.js'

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
    // Création de la div bombe
    const div = document.createElement('div')
    div.className = "bomb";
    const content = document.createTextNode("Tic! Tac!")
    div.appendChild(content)

    // Placement de la bombe
    const playground = domElement.playground
    div.style.transform = `translate(${player.position.x}px, ${player.position.y}px)`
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
    }, 5000);
}