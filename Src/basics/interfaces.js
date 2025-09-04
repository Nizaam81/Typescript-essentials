//  All Interface Examples in TypeScript
var p1 = { name: "Nizam", age: 25 };
console.log("Person:", p1);
var e1 = { id: 1, name: "Ali" };
var e2 = { id: 2, name: "Sara", department: "IT" };
console.log("Employees:", e1, e2);
var u1 = { id: 100, username: "John" };
// u1.id = 200; // ❌ Error (readonly)
console.log("User:", u1);
var add = function (x, y) { return x + y; };
var mul = function (x, y) { return x * y; };
console.log("Add:", add(5, 3));
console.log("Mul:", mul(5, 3));
var scores = {
    math: 90,
    english: 85,
    science: 95,
};
console.log("Scores:", scores);
var d = { name: "Tommy", breed: "Labrador" };
console.log("Dog:", d);
var obj = { a: "hello", b: 42, c: true };
console.log("Multiple Inheritance:", obj);
var Car = /** @class */ (function () {
    function Car(brand) {
        this.brand = brand;
    }
    Car.prototype.drive = function () {
        console.log("".concat(this.brand, " is driving..."));
    };
    return Car;
}());
var myCar = new Car("Tesla");
myCar.drive();
var dev = { name: "Imran", skills: ["TypeScript", "React"] };
console.log("Developer:", dev);
