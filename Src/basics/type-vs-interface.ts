// type-vs-interface.ts

// ✅ Example 1: Using type alias
type UserType = {
  id: number;
  name: string;
};

const user1: UserType = {
  id: 1,
  name: "Alice",
};

// ✅ Example 2: Using interface
interface UserInterface {
  id: number;
  name: string;
}

const user2: UserInterface = {
  id: 2,
  name: "Bob",
};

// ✅ Example 3: Extending interface
interface Admin extends UserInterface {
  role: string;
}

const admin: Admin = {
  id: 3,
  name: "Charlie",
  role: "superadmin",
};

// ✅ Example 4: Union with type alias
type Status = "success" | "error" | "loading";

// renamed to appStatus (not 'status') to avoid conflict with DOM
let appStatus: Status = "success";
console.log("App Status:", appStatus);

// ✅ Example 5: Intersection with type alias
type Audit = {
  createdAt: Date;
};

type AdminUser = UserType & Audit;

const adminUser: AdminUser = {
  id: 4,
  name: "David",
  createdAt: new Date(),
};

console.log("User1:", user1);
console.log("User2:", user2);
console.log("Admin:", admin);
console.log("AdminUser:", adminUser);
