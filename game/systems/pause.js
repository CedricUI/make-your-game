let isPaused = false

export function isGamePaused() {
    return isPaused
}

export function initPauseMenu() {
    const resumeButton = document.getElementById("pause-resume")
    const restartButton = document.getElementById("pause-restart")

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            setPauseState(!isPaused)
        }
    })

    if (resumeButton) {
        resumeButton.addEventListener("click", () => {
            setPauseState(false)
        })
    }

    if (restartButton) {
        restartButton.addEventListener("click", () => {
            window.location.reload()
        })
    }
}

function setPauseState(state) {
    isPaused = state
    togglePauseMenu(state)
}

function togglePauseMenu(state) {
    const menu = document.getElementById("pause-menu")
    if (!menu) return

    if (state) {
        menu.classList.remove("hidden")
        menu.setAttribute("aria-hidden", "false")
    } else {
        menu.classList.add("hidden")
        menu.setAttribute("aria-hidden", "true")
    }
}
