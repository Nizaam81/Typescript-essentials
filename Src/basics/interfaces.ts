//  All Interface Examples in TypeScript

// 1. Basic Interface
interface Person {
  name: string;
  age: number;
}
let p1: Person = { name: "Nizam", age: 25 };
console.log("Person:", p1);

// 2. Optional Properties
interface Employee {
  id: number;
  name: string;
  department?: string; // optional
}
let e1: Employee = { id: 1, name: "Ali" };
let e2: Employee = { id: 2, name: "Sara", department: "IT" };
console.log("Employees:", e1, e2);

// 3. Readonly Properties
interface User {
  readonly id: number;
  username: string;
}
let u1: User = { id: 100, username: "John" };
// u1.id = 200; // ❌ Error (readonly)
console.log("User:", u1);

// 4. Function Types
interface MathOperation {
  (a: number, b: number): number;
}
let add: MathOperation = (x, y) => x + y;
let mul: MathOperation = (x, y) => x * y;
console.log("Add:", add(5, 3));
console.log("Mul:", mul(5, 3));

// 5. Index Signatures (Dynamic Keys)
interface ScoreBoard {
  [subject: string]: number;
}
let scores: ScoreBoard = {
  math: 90,
  english: 85,
  science: 95,
};
console.log("Scores:", scores);

// 6. Extending Interfaces
interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}
let d: Dog = { name: "Tommy", breed: "Labrador" };
console.log("Dog:", d);

// 7. Multiple Inheritance
interface A { a: string; }
interface B { b: number; }
interface C extends A, B { c: boolean; }
let obj: C = { a: "hello", b: 42, c: true };
console.log("Multiple Inheritance:", obj);

// 8. Interface for Classes
interface Vehicle {
  brand: string;
  drive(): void;
}
class Car implements Vehicle {
  constructor(public brand: string) {}
  drive(): void {
    console.log(`${this.brand} is driving...`);
  }
}
let myCar = new Car("Tesla");
myCar.drive();

// 9. Interface Merging
interface Developer {
  name: string;
}
interface Developer {
  skills: string[];
}
let dev: Developer = { name: "Imran", skills: ["TypeScript", "React"] };
console.log("Developer:", dev);


