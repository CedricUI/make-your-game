const TILE = 80

const level = [
  "..#######",
  "..#.#.#.#",
  "#########",
  "#.#.#.#.#",
  "#########",
  "#.#.#.#.#",
  "#########",
  "#.#.#.#.",
  "#######",
]

const bricks = level.flatMap((row, rowIndex) =>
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

bricks.forEach(b => {
  const el = document.createElement("div")
  el.className = "bricks"

  Object.assign(el.style, {
    left: `${b.x}px`,
    top: `${b.y}px`,
    width: `${b.width}px`,
    height: `${b.height}px`,
  })

  fragment.appendChild(el)
})

playground.appendChild(fragment)