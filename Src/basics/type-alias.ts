// 📘 All Type Alias Examples in TypeScript (Fixed)

// 1. Basic Type Alias
type Username = string;
let user1: Username = "Nizam";
console.log("Username:", user1);

// 2. Union Types with Alias
type ID = number | string;
let empId1: ID = 101;
let empId2: ID = "E-102";
console.log("IDs:", empId1, empId2);

// 3. Object Type Alias
type Person = {
  name: string;
  age: number;
};
let p1: Person = { name: "Ali", age: 25 };
console.log("Person:", p1);

// 4. Optional and Readonly
type User = {
  readonly id: number;
  name: string;
  email?: string; // optional
};
let u1: User = { id: 1, name: "Sara" };
// u1.id = 2; // ❌ Error (readonly)
console.log("User:", u1);

// 5. Function Type Alias
type MathOperation = (a: number, b: number) => number;
let add: MathOperation = (x, y) => x + y;
let mul: MathOperation = (x, y) => x * y;
console.log("Add:", add(5, 3));
console.log("Mul:", mul(5, 3));

// 6. Union with String Literals
type Role = "Admin" | "User" | "Guest";
let r1: Role = "Admin";
// let r2: Role = "SuperAdmin"; // ❌ Error
console.log("Role:", r1);

// 7. Intersection Types
type Address = {
  city: string;
  country: string;
};
type Employee = Person & Address; // Merge Person + Address
let emp: Employee = {
  name: "John",
  age: 30,
  city: "Delhi",
  country: "India",
};
console.log("Employee:", emp);

// 8. Alias with Arrays
type StringArray = string[];
type NumberArray = Array<number>;
let names: StringArray = ["Ali", "Sara", "Imran"];
let numbers: NumberArray = [1, 2, 3, 4];
console.log("Names:", names);
console.log("Numbers:", numbers);

// 9. Generic Type Alias (Fixed name)
type ApiResponse<T> = {
  data: T;
  status: number;
};
let stringResponse: ApiResponse<string> = { data: "Success", status: 200 };
let numberResponse: ApiResponse<number> = { data: 123, status: 200 };
console.log("String Response:", stringResponse);
console.log("Number Response:", numberResponse);


