import { domElement } from '../domElements.js'

// let counter = 0 pour plutard avec le timer
export function bomb(player){
    player.element.addEventListener("keydown", function(e){
        if (player.keys.Space === e.code) {
            // counter++
            getBomb(player)
        }
    })
}

function getBomb(player){
    // const player = domElement.player
    const playground = domElement.playground
    const div = document.createElement('div')
    // div.className = "bomb" + " " + counter; ajout un set-attribut c'est plus propre
    div.className = "bomb";
    const bombClass = document.getElementsByClassName("bomb")
    const content = document.createTextNode("Tic! Tac!")
    div.appendChild(content)
    console.log("BOM!!!!")
    console.log("player : ", player.position)
    console.log("player x : ", player.position.x)
    console.log("bombClass : ", bombClass)
    // div.style.border = `3px solid`
    div.style.transform = `translate(${player.position.x}px, ${player.position.y}px)`
    // player.element.style.transform = `translate(${player.position.x}px, ${player.position.y}px)`

    
    playground.appendChild(div)


}