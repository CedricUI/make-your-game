import { domElement } from '../domElements.js'

export function bomb(player){
    player.element.addEventListener("keydown", function(e){
        if (player.keys.Space === e.code) {
            getBomb()
        }
    })
}

function getBomb(){
    const player = domElement.player
    const body = domElement.body
    const playground = domElement.playground
    const div = document.createElement('div')
    const content = document.createTextNode("Tic! Tac!")
    div.appendChild(content)
    
    playground.appendChild(div)
    console.log("BOM!!!!")

}