//  All Object Declaration Ways in TypeScript

// 1. Basic object with inline type
let person: { name: string; age: number } = {
  name: "Nizam",
  age: 25,
};
console.log("person:", person);

// 2. Object with optional property
let employee: { id: number; name: string; department?: string } = {
  id: 1,
  name: "Sara",
};
console.log("employee (optional):", employee);

// 3. Object with readonly property
let user: { readonly id: number; name: string } = {
  id: 101,
  name: "Ali",
};
// user.id = 200; //  Error (readonly)
console.log("user:", user);

// 4. Object with index signature (dynamic keys)
let scores: { [key: string]: number } = {
  math: 90,
  english: 85,
};
scores["science"] = 88;
console.log("scores:", scores);

// 5. Object using type alias
type Car = {
  brand: string;
  year: number;
  electric?: boolean;
};
let car1: Car = { brand: "Tesla", year: 2023, electric: true };
let car2: Car = { brand: "Toyota", year: 2019 };
console.log("cars:", car1, car2);

// 6. Object using interface
interface Product {
  id: number;
  name: string;
  price: number;
}
let product: Product = { id: 1, name: "Laptop", price: 75000 };
console.log("product:", product);

// 7. Nested object
let company: {
  name: string;
  address: { city: string; country: string };
} = {
  name: "TechCorp",
  address: {
    city: "Bangalore",
    country: "India",
  },
};
console.log("company:", company);

// 8. Object with array properties
let student: {
  name: string;
  subjects: string[];
} = {
  name: "Aisha",
  subjects: ["Math", "Science", "History"],
};
console.log("student:", student);

// 9. Record utility type (shortcut for index signature)
let roles: Record<string, string> = {
  admin: "Has full access",
  user: "Has limited access",
};
console.log("roles:", roles);

// 10. Partial, Required, Readonly (utility types)
type Person = { name: string; age: number; email?: string };

let partialPerson: Partial<Person> = { name: "John" }; // optional
let requiredPerson: Required<Person> = {
  name: "Mary",
  age: 30,
  email: "mary@mail.com",
};
let readonlyPerson: Readonly<Person> = {
  name: "Imran",
  age: 28,
  email: "imran@mail.com",
};
console.log("partialPerson:", partialPerson);
console.log("requiredPerson:", requiredPerson);
console.log("readonlyPerson:", readonlyPerson);


