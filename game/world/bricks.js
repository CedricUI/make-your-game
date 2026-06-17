// --- LISTE DES MURS ---
 export const bricks = [
    // Exemple : un petit bloc 10x10 au centre
  
    { x: 160, y: 0, width: 80, height: 80 },
    { x: 240, y: 0, width: 80, height: 80 },
    { x: 320, y: 0, width: 80, height: 80 },
    { x: 400, y: 0, width: 80, height: 80 },
    { x: 480, y: 0, width: 80, height: 80 },
    { x: 560, y: 0, width: 80, height: 80 },
    { x: 640, y: 0, width: 80, height: 80 },

    { x: 160, y: 80, width: 80, height: 80 },
    { x: 320, y: 80, width: 80, height: 80 },
    { x: 480, y: 80, width: 80, height: 80 },
    { x: 640, y: 80, width: 80, height: 80 },

    { x: 0, y: 160, width: 80, height: 80 },
    { x: 80, y: 160, width: 80, height: 80 },
    { x: 160, y: 160, width: 80, height: 80 },
    { x: 240, y: 160, width: 80, height: 80 },
    { x: 320, y: 160, width: 80, height: 80 },
    { x: 400, y: 160, width: 80, height: 80 },
    { x: 480, y: 160, width: 80, height: 80 },
    { x: 560, y: 160, width: 80, height: 80 },
    { x: 640, y: 160, width: 80, height: 80 },

    { x: 0, y: 240, width: 80, height: 80 },
    { x: 160, y: 240, width: 80, height: 80 },
    { x: 320, y: 240, width: 80, height: 80 },
    { x: 480, y: 240, width: 80, height: 80 },
    { x: 640, y: 240, width: 80, height: 80 },

    { x: 0, y: 320, width: 80, height: 80 },
    { x: 80, y: 320, width: 80, height: 80 },
    { x: 160, y: 320, width: 80, height: 80 },
    { x: 240, y: 320, width: 80, height: 80 },
    { x: 320, y: 320, width: 80, height: 80 },
    { x: 400, y: 320, width: 80, height: 80 },
    { x: 480, y: 320, width: 80, height: 80 },
    { x: 560, y: 320, width: 80, height: 80 },
    { x: 640, y: 320, width: 80, height: 80 },


    { x: 0, y: 400, width: 80, height: 80 },
    { x: 160, y: 400, width: 80, height: 80 },
    { x: 320, y: 400, width: 80, height: 80 },
    { x: 480, y: 400, width: 80, height: 80 },
    { x: 640, y: 400, width: 80, height: 80 },

    { x: 0, y: 480, width: 80, height: 80 },
    { x: 80, y: 480, width: 80, height: 80 },
    { x: 160, y: 480, width: 80, height: 80 },
    { x: 240, y: 480, width: 80, height: 80 },
    { x: 320, y: 480, width: 80, height: 80 },
    { x: 400, y: 480, width: 80, height: 80 },
    { x: 480, y: 480, width: 80, height: 80 },
    { x: 560, y: 480, width: 80, height: 80 },
    { x: 640, y: 480, width: 80, height: 80 },

    { x: 0, y: 560, width: 80, height: 80 },
    { x: 160, y: 560, width: 80, height: 80 },
    { x: 320, y: 560, width: 80, height: 80 },
    { x: 480, y: 560, width: 80, height: 80 },

    { x: 0, y: 640, width: 80, height: 80 },
    { x: 80, y: 640, width: 80, height: 80 },
    { x: 160, y: 640, width: 80, height: 80 },
    { x: 240, y: 640, width: 80, height: 80 },
    { x: 320, y: 640, width: 80, height: 80 },
    { x: 400, y: 640, width: 80, height: 80 },
    { x: 480, y: 640, width: 80, height: 80 },
    
]

// --- GÉNÉRATION DES MURS DANS LE DOM ---
bricks.forEach(b => {
    const el = document.createElement("div")
    el.className = "bricks"
    el.style.left = b.x + "px"
    el.style.top = b.y + "px"
    el.style.width = b.width + "px"
    el.style.height = b.height + "px"
    playground.appendChild(el)

    b.element = el   // ← on stocke l’élément DOM dans la brique
})

