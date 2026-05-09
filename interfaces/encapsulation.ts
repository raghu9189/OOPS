class Account{
    private amount: number = 0;
    constructor(){}
    deposit(amount: number): void{
        this.amount = amount;
    }
    getAmount(): void{
        console.log(this.amount);
    }
}

const acc = new Account();

acc.deposit(1200);
acc.getAmount();
