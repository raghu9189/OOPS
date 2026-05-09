// Belongs to class, not object.
class MathUtils {
    static PI = 3.14;

    static add(a: number, b: number): number {
        return a + b;
    }
}

console.log(MathUtils.PI);

console.log(MathUtils.add(2, 3));