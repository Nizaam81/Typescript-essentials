// type-vs-interface.ts
var user1 = {
    id: 1,
    name: "Alice",
};
var user2 = {
    id: 2,
    name: "Bob",
};
var admin = {
    id: 3,
    name: "Charlie",
    role: "superadmin",
};
// renamed to appStatus (not 'status') to avoid conflict with DOM
var appStatus = "success";
console.log("App Status:", appStatus);
var adminUser = {
    id: 4,
    name: "David",
    createdAt: new Date(),
};
console.log("User1:", user1);
console.log("User2:", user2);
console.log("Admin:", admin);
console.log("AdminUser:", adminUser);
