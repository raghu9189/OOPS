class User {
    #name: string;

    constructor(name: string) {
        this.#name = name;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (value.length > 0) {
            this.#name = value;
        }
    }
}

const u = new User("Raghu");

console.log(u.name);

u.name = "Kumar";

console.log(u.name);