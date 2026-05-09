"use strict";
// Dependency Inversion Principle (DIP)
// High-level modules should not depend on low-level modules.
// Both should depend on abstractions.
// Depend on interfaces, not concrete classes.
class MySQLDatabase {
    connect() {
        console.log("Connecting to MySQL");
    }
}
class MongoDatabase {
    connect() {
        console.log("Connecting to MongoDB");
    }
}
class UserService {
    db;
    constructor(db) {
        this.db = db;
    }
    start() {
        this.db.connect();
    }
}
const service1 = new UserService(new MySQLDatabase());
const service2 = new UserService(new MongoDatabase());
service1.start();
service2.start();
