// --- LISTE DES MURS ---
const walls = [
    // Exemple : un petit bloc 10x10 au centre
    { x: 245, y: 245, width: 50, height: 100 },
    { x: 0, y: 50, width: 100, height: 50 },
    { x: 50, y: 100, width: 100, height: 50 }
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