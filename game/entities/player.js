export class Player{
    name = "inconnu"
    position = {x : 0, y : 0}
    size = 80
    playerScale = 0.6
    life = 3
    speed = 2
    keys = {
        ArrowUp: false,
        ArrowDown: false,
        ArrowLeft: false,
        ArrowRight: false,
        Space: "Space"
    }

    constructor(element, right, bottom) {

        this.element = element
        this.right = right
        this.bottom = bottom
        
        this.element.addEventListener("keydown", e => {
            if (this.keys[e.key] !== undefined) this.keys[e.key] = true
        })
        this.element.addEventListener("keyup", e => {
            if (this.keys[e.key] !== undefined) this.keys[e.key] = false
        })
    }

}
