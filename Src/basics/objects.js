//  All Object Declaration Ways in TypeScript
// 1. Basic object with inline type
var person = {
    name: "Nizam",
    age: 25,
};
console.log("person:", person);
// 2. Object with optional property
var employee = {
    id: 1,
    name: "Sara",
};
console.log("employee (optional):", employee);
// 3. Object with readonly property
var user = {
    id: 101,
    name: "Ali",
};
// user.id = 200; //  Error (readonly)
console.log("user:", user);
// 4. Object with index signature (dynamic keys)
var scores = {
    math: 90,
    english: 85,
};
scores["science"] = 88;
console.log("scores:", scores);
var car1 = { brand: "Tesla", year: 2023, electric: true };
var car2 = { brand: "Toyota", year: 2019 };
console.log("cars:", car1, car2);
var product = { id: 1, name: "Laptop", price: 75000 };
console.log("product:", product);
// 7. Nested object
var company = {
    name: "TechCorp",
    address: {
        city: "Bangalore",
        country: "India",
    },
};
console.log("company:", company);
// 8. Object with array properties
var student = {
    name: "Aisha",
    subjects: ["Math", "Science", "History"],
};
console.log("student:", student);
// 9. Record utility type (shortcut for index signature)
var roles = {
    admin: "Has full access",
    user: "Has limited access",
};
console.log("roles:", roles);
var partialPerson = { name: "John" }; // optional
var requiredPerson = {
    name: "Mary",
    age: 30,
    email: "mary@mail.com",
};
var readonlyPerson = {
    name: "Imran",
    age: 28,
    email: "imran@mail.com",
};
console.log("partialPerson:", partialPerson);
console.log("requiredPerson:", requiredPerson);
console.log("readonlyPerson:", readonlyPerson);
