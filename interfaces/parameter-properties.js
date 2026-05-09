"use strict";
class AdminUser {
    name;
    password;
    constructor(name, password) {
        this.name = name;
        this.password = password;
    }
    get details() {
        return `Name: ${this.name}\n Password: ${this.password}`;
    }
    set(name, password) {
        this.name = name;
        this.password = password;
    }
}
const user = new AdminUser("Raghu", "1234");
console.log(user.details);
