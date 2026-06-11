// Délimitation du terrain de jeu
export class Playground {
    right = 740
    bottom = 740

    constructor(element) {
        this.element = element
    }

    limit(){
        this.element.style.width = `${this.right}px`
        this.element.style.height = `${this.bottom}px`
    }
}

