// import * as walls from '../entities/wall.js'


// --- LISTE DES MURS ---
const walls = [
    // Exemple : un petit bloc 10x10 au centre
    { x: 50, y: 50, width: 50, height: 50 },
    { x: 150, y: 50, width: 50, height: 50 },
    { x: 250, y: 50, width: 50, height: 50 },
    { x: 350, y: 50, width: 50, height: 50 },

    { x: 50, y: 150, width: 50, height: 50 },
    { x: 150, y: 150, width: 50, height: 50 },
    { x: 250, y: 150, width: 50, height: 50 },
    { x: 350, y: 150, width: 50, height: 50 },

    { x: 50, y: 250, width: 50, height: 50 },
    { x: 150, y: 250, width: 50, height: 50 },
    { x: 250, y: 250, width: 50, height: 50 },
    { x: 350, y: 250, width: 50, height: 50 },

    { x: 50, y: 350, width: 50, height: 50 },
    { x: 150, y: 350, width: 50, height: 50 },
    { x: 250, y: 350, width: 50, height: 50 },
    { x: 350, y: 350, width: 50, height: 50 },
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

export function collides(position, wall, size) {
    return (
        position.x < wall.x + wall.width &&
        position.x + size > wall.x &&
        position.y < wall.y + wall.height &&
        position.y + size > wall.y
    )
}

export function update(keys, speed, size, right, bottom, x, y , element) {
    console.log("walls = ",walls.wall)
    console.log("element = ",element)
    
    const news = {
        X : 0,
        Y : 0
    }
    
    news.X = x
    news.Y = y 
    
    // Calcule la nouvelle position souhaitée
    if (keys.ArrowRight) {
        news.X += speed
        console.log("keys.ArrowRight dans if = ", keys.ArrowRight)
        
    }
    
    if (keys.ArrowLeft)  news.X -= speed
    if (keys.ArrowUp)    news.Y -= speed
    if (keys.ArrowDown)  news.Y += speed
    
    // Clamp aux bords du terrain
    news.X = Math.max(0, Math.min(news.X, right  - size - 15))
    news.Y = Math.max(0, Math.min(news.Y, bottom - size - 15))
    
    // Hitbox du joueur à la nouvelle position
    const playerBox = { x: news.X, y: news.Y, size: size }
    
    // Test collision axe X séparément
    const boxX = { x: news.X, y: news.Y, size: size }
    if (!walls.some(w => collides(boxX, w, size))) {
        x = news.X
    }
    
    // Test collision axe Y séparément
    const boxY = { x: news.X, y: news.Y, size: size }
    if (!walls.some(w => collides(boxY, w, size))) {
        y = news.Y
    }
    
    element.style.transform = `translate(${news.X}px, ${news.Y}px)`
    requestAnimationFrame(update)
    }