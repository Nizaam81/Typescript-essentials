//  All Array Declaration Ways in TypeScript
// 1. Basic Array using []
var numbers = [1, 2, 3];
console.log("numbers:", numbers);
// 2. Generic Array type
var fruits = ["apple", "banana", "mango"];
console.log("fruits:", fruits);
// 3. Any type array
var random = [1, "hello", true, { id: 1 }];
console.log("random:", random);
// 4. Readonly array
var readonlyArr = [10, 20, 30];
console.log("readonlyArr:", readonlyArr);
// 5. Tuple (fixed length + defined types)
var person;
person = ["Nizam", 25, true];
console.log("person:", person);
// 6. Optional elements in Tuple
var employee;
employee = ["John"];
console.log("employee (optional):", employee);
// 7. Rest elements in Tuple
var colors;
colors = ["red", "blue", "green"];
console.log("colors:", colors);
// 8. Union type array
var mix = [1, "hello", 42];
console.log("mix:", mix);
// 9. Multi-dimensional array
var matrix = [
    [1, 2],
    [3, 4],
];
console.log("matrix:", matrix);
// 10. ReadonlyArray<T>
var nums = [100, 200, 300];
console.log("nums (ReadonlyArray):", nums);
