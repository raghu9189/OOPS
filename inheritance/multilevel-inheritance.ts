class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    eat() {
        console.log(`${this.name} is eating`);
    }
}

class Dog extends Animal {
    breed: any;
    constructor(name: string, breed: any) {
        super(name); // calls Animal constructor
        this.breed = breed;
    }

    bark() {
        console.log(`${this.name} is barking`);
    }
}

class Puppy extends Dog {
    age: any;
    constructor(name: string, breed: string, age: number) {
        super(name, breed); // calls Dog constructor
        this.age = age;
    }

    info() {
        console.log(
            `${this.name} is a ${this.breed} puppy and is ${this.age} months old`
        );
    }
}

const puppy = new Puppy("Tommy", "Labrador", 4);

puppy.eat();
puppy.bark();
puppy.info();