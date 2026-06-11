// --- LISTE DES MURS ---
const TILE = 80

const wallLevel = [
  ".........",
  ".#.#.#.#.",
  ".........",
  ".#.#.#.#.",
  ".........",
  ".#.#.#.#.",
  ".........",
  ".#.#.#.#.",
  ".........",
]

const walls = wallLevel.flatMap((row, rowIndex) =>
  [...row].flatMap((cell, colIndex) => {
    if (cell !== "#") return []

    return {
      x: colIndex * TILE,
      y: rowIndex * TILE,
      width: TILE,
      height: TILE,
    }
  })
)

// --- GÉNÉRATION DES MURS DANS LE DOM ---
const fragment = document.createDocumentFragment()

walls.forEach(w => {
  const el = document.createElement("div")
  el.className = "wall"

  Object.assign(el.style, {
    left: `${w.x}px`,
    top: `${w.y}px`,
    width: `${w.width}px`,
    height: `${w.height}px`,
  })

  fragment.appendChild(el)
})

playground.appendChild(fragment)