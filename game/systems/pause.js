let isPaused = false

export function isGamePaused() {
    return isPaused
}

export function initPauseMenu() {
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            isPaused = !isPaused
            togglePauseMenu(isPaused)
        }
    })
}

function togglePauseMenu(state) {
    const menu = document.getElementById("pause-menu")
    if (state) {
        menu.classList.remove("hidden")
    } else {
        menu.classList.add("hidden")
    }
}