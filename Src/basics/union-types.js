// union-types.ts
//  Example 1: Basic Union
var id;
id = 101; // valid
id = "EMP101"; // valid
// id = true;    //  invalid
console.log("ID:", id);
//  Example 2: Union in Functions
function printId(id) {
    console.log("Employee ID:", id);
}
printId(123);
printId("EMP456");
//  Example 3: Union with Arrays
var data = [];
data.push(1);
data.push("hello");
// data.push(true);  not allowed
console.log("Data Array:", data);
var appStatus;
appStatus = "success"; // valid
appStatus = "loading"; // valid
// appStatus = "failed"; //  invalid
console.log("App Status:", appStatus);
//  Example 5: Union + Function Return Types
function getValue(flag) {
    return flag ? 100 : "Done";
}
var result1 = getValue(true);
var result2 = getValue(false);
console.log("Result1:", result1);
console.log("Result2:", result2);
