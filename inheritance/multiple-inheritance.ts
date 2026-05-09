const A = {
    a() {
        console.log("A");
    }
};

const B = {
    b() {
        console.log("B");
    }
};

class C {
    b() {
        // throw new Error("Method not implemented.");
    }
    a() {
        // throw new Error("Method not implemented.");
    }
}

Object.assign(C.prototype, A, B);

const obj = new C();

obj.a();
obj.b();