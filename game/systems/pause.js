import { restartBtn, resumeBtn } from '../utils/buttons.js'
import { resetPlayerAnimation } from '../rendering/moveBomberman.js'

let isPaused = false
let currentPlayer = null

export function isGamePaused() {
    return isPaused
}

export function initPauseMenu(player = null) {
    currentPlayer = player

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
    if (state) {
        resetControlledPlayer()
        resetPlayerAnimation()
    }
    togglePauseMenu(state)
}

function resetControlledPlayer() {
    if (!currentPlayer) return

    currentPlayer.keys.ArrowUp = false
    currentPlayer.keys.ArrowDown = false
    currentPlayer.keys.ArrowLeft = false
    currentPlayer.keys.ArrowRight = false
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
