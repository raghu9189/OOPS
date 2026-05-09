class AdminUser{
    constructor(
        public name: string,
        private password: string
    ){}

    get details(): string{
        return `Name: ${this.name}\n Password: ${this.password}`;
    }

    set (name: string, password: string){
        this.name = name;
        this.password = password;
    }
}

const user = new AdminUser("Raghu", "1234");
console.log(user.details)