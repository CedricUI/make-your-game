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

export function restartBtn(number){
    const restartButton = domElement.restartButton[number]

  if (restartButton) {
        restartButton.addEventListener("click", () => {
            window.location.reload()
        })
    }
       
}
  
