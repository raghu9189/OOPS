class Vehicle{
    brand: string = ""
    maxSpeed: number = 0
    color: string = ""
    constructor(brand: string, maxSpeed: number, color: string){
        this.brand = brand,
        this.maxSpeed = maxSpeed,
        this.color = color
    }

     getBrand(){
        return this.brand;
     }

     setBrand(brand: string){
        this.brand = brand;
     }
}

const myAudi = new Vehicle("audi", 210, "red");

console.log(myAudi.getBrand());