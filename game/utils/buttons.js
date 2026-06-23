import { setPauseState } from '../systems/pause.js'
import { domElement } from '../domElements.js'

export function resumeBtn(){
    const resumeButton = domElement.resumeButton

   if (resumeButton) {
        resumeButton.addEventListener("click", () => {
            setPauseState(false)
        })
    }  
}

export function restartBtn(name){
    const restartButton = document.getElementById(name)

  if (restartButton) {
        restartButton.addEventListener("click", () => {
            window.location.reload()
        })
    } 
}
  
