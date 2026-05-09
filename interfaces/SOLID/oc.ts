// open closed principle
// An entity should be open for extention but closed for modification
// class PaymentService {
//   processPayment(type: string) {
//     if (type === "card") {
//         console.log("Card payment");
//     }
    
//     if (type === "upi") {
//         console.log("UPI payment");
//     }
//   }
// }
// const myPayment = new PaymentService();
// myPayment.processPayment("card");

// problem with approach is if we want to add another payment method lets say paypal we have to modify PaymentService


// Open Closed Principle with Interface + Polymorphism
interface PaymentMethod{
    pay(): void;
}

class UpPaymentMethod implements PaymentMethod {
    pay(): void {
        console.log("UPI payment is in process")
    }
}

class PaypalPayment implements PaymentMethod {
    pay(): void {
        console.log("Paypal payment is in process")
    }
}

class PaymentService{
    processPayment(method: PaymentMethod): void{
        method.pay();
    }
}

// New Payment is added in future
class CardPayment implements PaymentMethod {
    pay(): void {
        console.log("Card payment is in process")
    }
}

const service = new PaymentService();
service.processPayment(new UpPaymentMethod());
service.processPayment(new PaypalPayment());


