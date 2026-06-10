export class Player{
    name = "inconnu"
    position = {x : 0, y : 0}
    size = 90
    life = 3
    speed = 10
    keys = {
        ArrowUp: false,
        ArrowDown: false,
        ArrowLeft: false,
        ArrowRight: false
    }  
    // // Sauvegarde la position actuelle
    //    news = {
    //     x : this.position.x,
    //     y : this.position.y 
    // }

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
    

   
    
    // handleEvent(e) {
        
    //     if(e.key === 'ArrowRight' && this.position.x < (this.right - this.size)){
    //         this.position.x += this.speed
    //         this.element.style.transform = `translate(${this.position.x}px, ${this.position.y}px)`
    //     }
    //     if(e.key === 'ArrowLeft'&& this.position.x > 0){
    //         this.position.x  -= this.speed
    //         this.element.style.transform = `translate(${this.position.x}px, ${this.position.y}px)`
    //     }
    //     if(e.key === 'ArrowUp' && this.position.y > 0){
    //         this.position.y -= this.speed
    //         this.element.style.transform = `translate(${this.position.x}px, ${this.position.y}px)`
    //     }
    //     if(e.key === 'ArrowDown' && this.position.y < (this.bottom - this.size)){
    //         this.position.y += this.speed
    //         this.element.style.transform = `translate(${this.position.x}px, ${this.position.y}px)`
    //     }
    // }
}
