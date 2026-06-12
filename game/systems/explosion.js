import { domElement } from '../domElements.js'

export function explosion(bombX, bombY){
    // Création de la div exploision 
    const div = document.createElement('div')
    div.className = "exploision";
    const content = document.createTextNode("FEU")
    div.appendChild(content)
    
    // Placement de l'explosion
    const playground = domElement.playground
    div.style.transform = `translate(${bombX}px, ${bombY}px)`
    playground.appendChild(div)
    console.log("EXPLOSION")
}