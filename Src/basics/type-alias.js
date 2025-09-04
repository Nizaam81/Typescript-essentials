// 📘 All Type Alias Examples in TypeScript (Fixed)
var user1 = "Nizam";
console.log("Username:", user1);
var empId1 = 101;
var empId2 = "E-102";
console.log("IDs:", empId1, empId2);
var p1 = { name: "Ali", age: 25 };
console.log("Person:", p1);
var u1 = { id: 1, name: "Sara" };
// u1.id = 2; // ❌ Error (readonly)
console.log("User:", u1);
var add = function (x, y) { return x + y; };
var mul = function (x, y) { return x * y; };
console.log("Add:", add(5, 3));
console.log("Mul:", mul(5, 3));
var r1 = "Admin";
// let r2: Role = "SuperAdmin"; // ❌ Error
console.log("Role:", r1);
var emp = {
    name: "John",
    age: 30,
    city: "Delhi",
    country: "India",
};
console.log("Employee:", emp);
var names = ["Ali", "Sara", "Imran"];
var numbers = [1, 2, 3, 4];
console.log("Names:", names);
console.log("Numbers:", numbers);
var stringResponse = { data: "Success", status: 200 };
var numberResponse = { data: 123, status: 200 };
console.log("String Response:", stringResponse);
console.log("Number Response:", numberResponse);
