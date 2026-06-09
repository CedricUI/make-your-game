// Délimitation du terrain de jeu
export class Playground {

    right = 600
    bottom = 600

    constructor(element) {
        this.element = element
    }

    linit(){
        this.element.style.width = `${this.right}px`
        this.element.style.height = `${this.bottom}px`
    }
    
}

