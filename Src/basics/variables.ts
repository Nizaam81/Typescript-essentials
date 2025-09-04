//  LET - can be reassigned
let username: string = "Nizam";
console.log(username); // Nizam

username = "Muhammed";
console.log(username); // Muhammed

//  CONST - cannot be reassigned
const pi: number = 3.14;
console.log(pi);  // 3.14
// pi = 3.15;  Error

//  VAR - function scoped (old way, avoid)
var city: string = "Hyderabad";
console.log(city); // Hyderabad

city = "Delhi";
console.log(city); // Delhi

//  Number, String, Boolean
let age: number = 22;
let country: string = "India";
let isGymMember: boolean = true;

console.log(age, country, isGymMember); // 22 India true

//  Arrays
let numbers: number[] = [10, 20, 30, 40];
let fruits: string[] = ["Apple", "Mango", "Banana"];

console.log(numbers[0]); // 10
console.log(fruits[2]); // Banana

//  Objects
let employee: { name: string; age: number; active: boolean } = {
    name: "Nizam",
    age: 22,
    active: true
};

console.log(employee.name);  // Nizam
console.log(employee.age);   // 22
console.log(employee.active); // true

//  ANY - can hold any type
let data: any = "Hello";
console.log(data); // Hello

data = 123;
console.log(data); // 123

data = true;
console.log(data); // true

//  UNKNOWN - safer any, check type before using
let value: unknown = "Nizam";
console.log(value);

value = 22;
console.log(value);

value = true;
if (typeof value === "boolean") {
    console.log("Value is boolean:", value); //  Safe
}

//  Union Types - variable can have multiple types
let phone: string | number;
phone = "9876543210";
console.log(phone);

phone = 9876543210;
console.log(phone);

// Type Inference - TS automatically detects type
let cityName = "Mumbai";  // inferred as string
console.log(cityName);

// cityName = 123;  Error - cannot assign number

