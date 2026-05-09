interface IEat {
    eat(): void;
}

interface ISpeak {
    speak(): void;
}

class Dog implements IEat, ISpeak {
     name: string;

    constructor(name: string){
        this.name = name
    }

    
   get getName(): string{
    return this.name
   };

   set setName(name: string){
    this.name = name;
   }
    

    eat(): void {
        console.log(`Dog ${this.name} is eating`)
    }

    speak(): void {
        console.log(`Dog ${this.name} is speaking`)
    }
}

const myDog = new Dog("Snoopy");
myDog.eat();
myDog.speak();
myDog.setName = "Puppy";
console.log(myDog.getName);

class GermanDog extends Dog {
    constructor(name: string){
        super(name);
    }
}

const myGermanDog = new GermanDog("German Shephard");
myGermanDog.eat()

