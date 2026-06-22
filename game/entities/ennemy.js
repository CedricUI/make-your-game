export class Ennemy {
    name = "inconnu"
    position = { x: 650, y: 650 }  // coin libre, loin des murs
    size = 80                      // taille réelle du sprite
    speed = 0.4
    keys = {
        ArrowUp: false,
        ArrowDown: false,
        ArrowLeft: false,
        ArrowRight: true,          // démarre vers la droite
    }
    currentDirection = "right"

    constructor(element, nbr, right, bottom) {
        this.nbr = nbr
        this.element = element
        this.right = right
        this.bottom = bottom
    }
}
