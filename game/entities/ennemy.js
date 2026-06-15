export class Ennemy{
    name = "inconnu"
    position = {x : 0, y : 0}
    size = 80
    playerScale = 0.6
    speed = 1
    keys = {
        ArrowUp: false,
        ArrowDown: false,
        ArrowLeft: false,
        ArrowRight: false,
        Space: "Space"
    }
    constructor(element, nbr, right, bottom) {
        this.nbr = nbr
        this.element = element
        this.right = right
        this.bottom = bottom
    }
}

