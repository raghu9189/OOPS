"use strict";
// open closed principle
// An entity should be open for extention but closed for modification
// class PaymentService {
//   processPayment(type: string) {
//     if (type === "card") {
//         console.log("Card payment");
//     }
class CardPayment {
    pay() {
        console.log("Card payment is in process");
    }
}
class UpPaymentMethod {
    pay() {
        console.log("UPI payment is in process");
    }
}
class PaypalPayment {
    pay() {
        console.log("Paypal payment is in process");
    }
}
class PaymentService {
    processPayment(method) {
        method.pay();
    }
}
const myPayment = new PaymentService();
myPayment.processPayment(new UpPaymentMethod());
myPayment.processPayment(new PaypalPayment());
