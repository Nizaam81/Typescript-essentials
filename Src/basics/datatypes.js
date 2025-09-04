// 1. STRING
var myName = "Nizam";
console.log("Name:", myName);
// 2. NUMBER
var age = 23;
console.log("Age:", age);
// 3. BOOLEAN
var isActive = true;
console.log("Active:", isActive);
// 4. NULL & UNDEFINED
var emptyValue = null;
var notAssigned = undefined;
console.log("Null:", emptyValue, "Undefined:", notAssigned);
// 5. ANY (Avoid using too much)
var randomValue = "Hello";
randomValue = 100;
randomValue = true;
console.log("Any Type:", randomValue);
// 6. UNKNOWN (Safer than any)
var safeValue = "Secure";
console.log("Unknown Type:", safeValue);
// 7. VOID (Functions returning nothing)
function greetUser() {
    console.log("Hello, welcome to TypeScript!");
}
greetUser();
// 8. NEVER (Function that never returns)
function throwError(message) {
    throw new Error(message);
}
// 9. ARRAY
var numbers = [1, 2, 3, 4, 5];
console.log("Numbers Array:", numbers);
// 10. TUPLE
var person = ["Nizam", 23];
console.log("Tuple:", person);
// 11. OBJECT
var user = {
    name: "Nizam",
    age: 23,
    isAdmin: true
};
console.log("User Object:", user);
// 12. UNION TYPES
var id;
id = 101;
console.log("ID:", id);
id = "TS101";
console.log("ID:", id);
