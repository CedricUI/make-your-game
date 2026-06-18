export function createFpsCounter() {
    const el = document.createElement("div")
    el.id = "fps-counter"
    document.body.appendChild(el)

    let lastTime = performance.now()
    let frames = 0
    let fps = 0

    function update() {
        frames++
        const now = performance.now()
        const delta = now - lastTime
        if (delta >= 1000) {
            fps = Math.round((frames * 1000) / delta)
            el.textContent = `${fps} FPS`
            frames = 0
            lastTime = now
        }
    }

    return { update }
}