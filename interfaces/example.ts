class Person{
    personName: string = "";
    constructor(
        personName: string
    ){
        this.personName = personName;
    }
}

const per = new Person("Raghu");
console.log(per.personName);