import { domElement } from '../domElements.js'
import { restartBtn } from "../utils/buttons.js"


export function endGame(){
    
    const div = document.createElement("div")
    const popEnd = `<section>
    <h2>GAME OVER</h2>
    <div><span>Score : </span><span>life : </span><span>Bomdes : </span><span>Temps : </span></div>
    <menu>
      <button class="pause-restart">Recommencer</button>
      <button>Enregistrer</button>
    </menu>
  </section>`
    div.innerHTML = popEnd
    domElement.body.append(div)

        restartBtn(1)
}