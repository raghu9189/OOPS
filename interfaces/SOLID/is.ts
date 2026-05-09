// Interface Segragation Principle (ISP)
// Clients should not be forced to depend on methods they do not use.
// Avoid fat interfaces.

// interface IWorker {
//     work(): void;
//     eat(): void;
// }

// class Robot implements IWorker{
//     work(): void{
//         console.log("Robot is working..")
//     }
//      eat(): void {
//         throw new Error("Eating method is not supported")
//     }
// }
// Problem:
// Robot forced to implement unnecessary method.

// split interfaces

interface IEatable {
    eat(): void;
}

interface IWorkable {
    work(): void;
}

class Robot implements IWorkable{
        work(): void{
        console.log("Robot is working")
    }
}

class Human {
    work(): void{
        console.log("Human is working")
    }
     eat(): void {
        throw new Error("Human is eating")
    }
}
