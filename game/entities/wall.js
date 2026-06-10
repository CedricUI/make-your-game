// // --- LISTE DES MURS ---
// const walls = [
//     // Exemple : un petit bloc 10x10 au centre
//     { x: 50, y: 50, width: 50, height: 50 },
//     { x: 150, y: 50, width: 50, height: 50 },
//     { x: 250, y: 50, width: 50, height: 50 },
//     { x: 350, y: 50, width: 50, height: 50 },

//     { x: 50, y: 150, width: 50, height: 50 },
//     { x: 150, y: 150, width: 50, height: 50 },
//     { x: 250, y: 150, width: 50, height: 50 },
//     { x: 350, y: 150, width: 50, height: 50 },

//     { x: 50, y: 250, width: 50, height: 50 },
//     { x: 150, y: 250, width: 50, height: 50 },
//     { x: 250, y: 250, width: 50, height: 50 },
//     { x: 350, y: 250, width: 50, height: 50 },

//     { x: 50, y: 350, width: 50, height: 50 },
//     { x: 150, y: 350, width: 50, height: 50 },
//     { x: 250, y: 350, width: 50, height: 50 },
//     { x: 350, y: 350, width: 50, height: 50 },
// ]

// // --- GÉNÉRATION DES MURS DANS LE DOM ---
// walls.forEach(w => {
//     const el = document.createElement("div")
//     el.className = "wall"
//     el.style.left = w.x + "px"
//     el.style.top = w.y + "px"
//     el.style.width = w.width + "px"
//     el.style.height = w.height + "px"
//     playground.appendChild(el)
// })
