import { restartBtn, resumeBtn } from '../utils/buttons.js'

let isPaused = false

export function isGamePaused() {
    return isPaused
}

export function initPauseMenu() {

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            setPauseState(!isPaused)
        }
    })

   resumeBtn()
   restartBtn("pause-restart") 
}

export function setPauseState(state) {
    isPaused = state
    togglePauseMenu(state)
}

function togglePauseMenu(state) {
    const menu = document.getElementById("pause-menu")
    const player = document.getElementById("player")

    if (!menu) return

    if (state) {
        menu.classList.remove("hidden")
        menu.setAttribute("aria-hidden", "false")
    } else {
        menu.classList.add("hidden")
        menu.setAttribute("aria-hidden", "true")
        if (player) {
            player.focus()
        }
    }
}
