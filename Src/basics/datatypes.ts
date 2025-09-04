// 1. STRING
let myName: string = "Nizam";
console.log("Name:", myName);

// 2. NUMBER
let age: number = 23;
console.log("Age:", age);

// 3. BOOLEAN
let isActive: boolean = true;
console.log("Active:", isActive);

// 4. NULL & UNDEFINED
let emptyValue: null = null;
let notAssigned: undefined = undefined;
console.log("Null:", emptyValue, "Undefined:", notAssigned);

// 5. ANY (Avoid using too much)
let randomValue: any = "Hello";
randomValue = 100;
randomValue = true;
console.log("Any Type:", randomValue);

// 6. UNKNOWN (Safer than any)
let safeValue: unknown = "Secure";
console.log("Unknown Type:", safeValue);

// 7. VOID (Functions returning nothing)
function greetUser(): void {
    console.log("Hello, welcome to TypeScript!");
}
greetUser();

// 8. NEVER (Function that never returns)
function throwError(message: string): never {
    throw new Error(message);
}



// 9. ARRAY
let numbers: number[] = [1, 2, 3, 4, 5];
console.log("Numbers Array:", numbers);

// 10. TUPLE
let person: [string, number] = ["Nizam", 23];
console.log("Tuple:", person);

// 11. OBJECT
let user: { name: string; age: number; isAdmin: boolean } = {
    name: "Nizam",
    age: 23,
    isAdmin: true
};
console.log("User Object:", user);

// 12. UNION TYPES
let id: string | number;
id = 101;
console.log("ID:", id);
id = "TS101";
console.log("ID:", id);
