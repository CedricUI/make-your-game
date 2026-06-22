import { domElement } from '../domElements.js'
import { BreakBricks } from './breakingBricks.js'

export function explosion(bombX, bombY, player, ennemy){
    getExplosion(bombX, bombY)
    console.log("EXPLOSION")
    deleteExplosion()
    BreakBricks(bombX - 100, bombY - 100, player, ennemy)
}

function getExplosion(bombX, bombY){
    // Création de la div exploision 
    const parentDiv = document.createElement('div')
    const enfantDiv1 = document.createElement('div')
    const enfantDiv2 = document.createElement('div')
    parentDiv.className = "explosion";
    const content = document.createTextNode("FEU")
    parentDiv.appendChild(content)
    
    // Placement de l'explosion
    const playground = domElement.playground
    parentDiv.style.transform = `translate(${bombX-120}px, ${bombY - 40}px)`
    parentDiv.appendChild(enfantDiv1)
    parentDiv.appendChild(enfantDiv2)
    playground.appendChild(parentDiv)
}

function deleteExplosion(){
    setTimeout(() => {
        const explosionClass = document.getElementsByClassName("explosion")
        explosionClass[0].remove()
    }, 1000);
    console.log("Terminer")
}
