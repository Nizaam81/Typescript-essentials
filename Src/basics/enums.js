//  All Enum Examples in TypeScript
// 1. Basic Numeric Enum
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
var move = Direction.Up;
console.log("Direction.Up:", move); // 0
// 2. Numeric Enum with Custom Start
var StatusCode;
(function (StatusCode) {
    StatusCode[StatusCode["OK"] = 200] = "OK";
    StatusCode[StatusCode["BadRequest"] = 400] = "BadRequest";
    StatusCode[StatusCode["Unauthorized"] = 401] = "Unauthorized";
})(StatusCode || (StatusCode = {}));
console.log("StatusCode.OK:", StatusCode.OK); // 200
// 3. String Enum
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["User"] = "USER";
    Role["Guest"] = "GUEST";
})(Role || (Role = {}));
console.log("Role.Admin:", Role.Admin); // "ADMIN"
// 4. Heterogeneous Enum (Not recommended)
var Mix;
(function (Mix) {
    Mix[Mix["No"] = 0] = "No";
    Mix["Yes"] = "YES";
})(Mix || (Mix = {}));
console.log("Mix.Yes:", Mix.Yes); // "YES"
var dir = 2 /* DirectionConst.Left */;
console.log("DirectionConst.Left:", dir); // 2
// 6. Enum with Functions
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["Info"] = 0] = "Info";
    LogLevel[LogLevel["Warning"] = 1] = "Warning";
    LogLevel[LogLevel["Error"] = 2] = "Error";
})(LogLevel || (LogLevel = {}));
function logMessage(level, message) {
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
var Colors;
(function (Colors) {
    Colors[Colors["Red"] = 1] = "Red";
    Colors[Colors["Green"] = 2] = "Green";
    Colors[Colors["Blue"] = 3] = "Blue";
})(Colors || (Colors = {}));
console.log("Colors.Green:", Colors.Green); // 2
console.log("Colors[2]:", Colors[2]); // "Green"
