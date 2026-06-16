// --- LISTE DES MURS ---
export const walls = [
    // Exemple : un petit bloc 10x10 au centre
    { x: 80, y: 80, width: 80, height: 80 },
    { x: 240, y: 80, width: 80, height: 80 },
    { x: 400, y: 80, width: 80, height: 80 },
    { x: 560, y: 80, width: 80, height: 80 },

    { x: 80, y: 240, width: 80, height: 80 },
    { x: 240, y: 240, width: 80, height: 80 },
    { x: 400, y: 240, width: 80, height: 80 },
    { x: 560, y: 240, width: 80, height: 80 },

    { x: 80, y: 400, width: 80, height: 80 },
    { x: 240, y: 400, width: 80, height: 80 },
    { x: 400, y: 400, width: 80, height: 80 },
    { x: 560, y: 400, width: 80, height: 80 },

    { x: 80, y: 560, width: 80, height: 80 },
    { x: 240, y: 560, width: 80, height: 80 },
    { x: 400, y: 560, width: 80, height: 80 },
    { x: 560, y: 560, width: 80, height: 80 },
]

// --- GÉNÉRATION DES MURS DANS LE DOM ---
walls.forEach(w => {
    const el = document.createElement("div")
    el.className = "wall"
    el.style.left = w.x + "px"
    el.style.top = w.y + "px"
    el.style.width = w.width + "px"
    el.style.height = w.height + "px"
    playground.appendChild(el)
})
