abstract class Vehicle {
    abstract start(): void;
}

class Car extends Vehicle{
    start(): void {
        console.log("Car is starting");
    }
}

const car = new Car();
car.start();