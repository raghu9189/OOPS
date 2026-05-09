// Dependency Inversion Principle (DIP)
// High-level modules should not depend on low-level modules.
// Both should depend on abstractions.
// Depend on interfaces, not concrete classes.

// class MySQLDatabase{
//     connect(): void{
//         console.log("Connecting to MySQL Database");
//     }
// }

// class UserService {
//     private db = new MySQLDatabase();
//     start(): void{
//         this.db.connect()
//     }
// }
// Problem:
// UserService tightly coupled to MySQL.
// Cannot easily switch DB.
interface IDatabaseConnect{
    connect(): void;
}

class MySQLDatabase implements IDatabaseConnect{
    connect(): void {
        console.log("Connecting to MySQL");
    }
}

class MongoDatabase implements IDatabaseConnect{
    connect(): void {
        console.log("Connecting to MongoDB");
    }
}

class UserService {
    constructor(private db: IDatabaseConnect){}
    start(): void{
        this.db.connect()
    }
}

const service1 = new UserService(new MySQLDatabase());
const service2 = new UserService(new MongoDatabase());

service1.start();
service2.start();
