class Animal {
    protected sound: string = "Roar";
}

class Lion extends Animal {
    makeSound() {
        console.log(this.sound);
    }
}

const lion1 = new Lion();

lion1.makeSound();