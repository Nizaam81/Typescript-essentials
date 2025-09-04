//  All Enum Examples in TypeScript

// 1. Basic Numeric Enum
enum Direction {
  Up,
  Down,
  Left,
  Right
}
let move: Direction = Direction.Up;
console.log("Direction.Up:", move); // 0

// 2. Numeric Enum with Custom Start
enum StatusCode {
  OK = 200,
  BadRequest = 400,
  Unauthorized = 401
}
console.log("StatusCode.OK:", StatusCode.OK); // 200

// 3. String Enum
enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}
console.log("Role.Admin:", Role.Admin); // "ADMIN"

// 4. Heterogeneous Enum (Not recommended)
enum Mix {
  No = 0,
  Yes = "YES"
}
console.log("Mix.Yes:", Mix.Yes); // "YES"

// 5. Const Enum (optimized at compile time)
const enum DirectionConst {
  Up,
  Down,
  Left,
  Right
}
let dir: DirectionConst = DirectionConst.Left;
console.log("DirectionConst.Left:", dir); // 2

// 6. Enum with Functions
enum LogLevel {
  Info,
  Warning,
  Error
}
function logMessage(level: LogLevel, message: string) {
  switch (level) {
    case LogLevel.Info:
      console.log("Info:", message);
      break;
    case LogLevel.Warning:
      console.log("Warning:", message);
      break;
    case LogLevel.Error:
      console.log("Error:", message);
      break;
  }
}
logMessage(LogLevel.Warning, "Low disk space");

// 7. Reverse Mapping (only for numeric enums)
enum Colors {
  Red = 1,
  Green,
  Blue
}
console.log("Colors.Green:", Colors.Green);  // 2
console.log("Colors[2]:", Colors[2]);        // "Green"


