//  All Array Declaration Ways in TypeScript

// 1. Basic Array using []
let numbers: number[] = [1, 2, 3];
console.log("numbers:", numbers);

// 2. Generic Array type
let fruits: Array<string> = ["apple", "banana", "mango"];
console.log("fruits:", fruits);

// 3. Any type array
let random: any[] = [1, "hello", true, { id: 1 }];
console.log("random:", random);

// 4. Readonly array
let readonlyArr: readonly number[] = [10, 20, 30];
console.log("readonlyArr:", readonlyArr);

// 5. Tuple (fixed length + defined types)
let person: [string, number, boolean];
person = ["Nizam", 25, true];
console.log("person:", person);

// 6. Optional elements in Tuple
let employee: [string, number?];
employee = ["John"];
console.log("employee (optional):", employee);

// 7. Rest elements in Tuple
let colors: [string, ...string[]];
colors = ["red", "blue", "green"];
console.log("colors:", colors);

// 8. Union type array
let mix: (string | number)[] = [1, "hello", 42];
console.log("mix:", mix);

// 9. Multi-dimensional array
let matrix: number[][] = [
  [1, 2],
  [3, 4],
];
console.log("matrix:", matrix);

// 10. ReadonlyArray<T>
let nums: ReadonlyArray<number> = [100, 200, 300];
console.log("nums (ReadonlyArray):", nums);

