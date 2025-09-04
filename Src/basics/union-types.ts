// union-types.ts

//  Example 1: Basic Union
let id: number | string;

id = 101;        // valid
id = "EMP101";   // valid
// id = true;    //  invalid

console.log("ID:", id);


//  Example 2: Union in Functions
function printId(id: number | string) {
  console.log("Employee ID:", id);
}

printId(123);
printId("EMP456");


//  Example 3: Union with Arrays
let data: (number | string)[] = [];

data.push(1);
data.push("hello");
// data.push(true);  not allowed

console.log("Data Array:", data);


//  Example 4: Union with Type Alias
type Status = "success" | "error" | "loading";

let appStatus: Status;

appStatus = "success";   // valid
appStatus = "loading";   // valid
// appStatus = "failed"; //  invalid

console.log("App Status:", appStatus);


//  Example 5: Union + Function Return Types
function getValue(flag: boolean): number | string {
  return flag ? 100 : "Done";
}

let result1 = getValue(true);
let result2 = getValue(false);

console.log("Result1:", result1);
console.log("Result2:", result2);
