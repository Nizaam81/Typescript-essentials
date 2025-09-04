//  All Function Declaration Ways in TypeScript

// 1. Normal function with parameter + return type
function add(a: number, b: number): number {
  return a + b;
}
console.log("add:", add(5, 3));

// 2. Function with optional parameter
function greet(name: string, age?: number): string {
  return age ? `Hello ${name}, you are ${age}` : `Hello ${name}`;
}
console.log("greet:", greet("Nizam"));
console.log("greet:", greet("Sara", 22));

// 3. Function with default parameter
function multiply(a: number, b: number = 2): number {
  return a * b;
}
console.log("multiply:", multiply(5));
console.log("multiply:", multiply(5, 3));

// 4. Function expression
const subtract: (x: number, y: number) => number = function (x, y) {
  return x - y;
};
console.log("subtract:", subtract(10, 3));

// 5. Arrow function
const square = (n: number): number => n * n;
console.log("square:", square(4));

// 6. Anonymous function in setTimeout
setTimeout(function () {
  console.log("Anonymous function executed!");
}, 500);

// 7. Function returning void
function logMessage(msg: string): void {
  console.log("Message:", msg);
}
logMessage("Hello world");

// 8. Function returning never (never finishes)
function throwError(msg: string): never {
  throw new Error(msg);
}
// throwError("This always throws");

// 9. Rest parameters
function sumAll(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log("sumAll:", sumAll(1, 2, 3, 4, 5));

// 10. Function with union types
function printId(id: number | string): void {
  console.log("ID:", id);
}
printId(101);
printId("A102");

// 11. Function type alias
type Operation = (a: number, b: number) => number;
const divide: Operation = (a, b) => a / b;
console.log("divide:", divide(10, 2));

// 12. Function inside object
let calculator = {
  add: (x: number, y: number): number => x + y,
  sub: (x: number, y: number): number => x - y,
};
console.log("calculator.add:", calculator.add(7, 3));

// 13. Function overloads
function format(input: string): string;
function format(input: number): string;
function format(input: string | number): string {
  return typeof input === "string" ? input.toUpperCase() : input.toFixed(2);
}
console.log("format(string):", format("hello"));
console.log("format(number):", format(123.456));

