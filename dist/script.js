"use strict";
// =============================================================================
// IMPORT
// =============================================================================
// In TypeScript you can import code (functions, types, classes) from other files
// or installed packages. `import type` means we only import the TYPE definitions,
// not any runtime code. This is useful to get autocomplete and type-safety from
// a library without increasing the bundle size.
// Here we import types from the "supabase-js" package just as an example —
// it is not actively used in the rest of this script.
Object.defineProperty(exports, "__esModule", { value: true });
// import type dist = require("@supabase/supabase-js");
// =============================================================================
// CONSOLE OUTPUT
// =============================================================================
// `console.log()` prints a message to the terminal (or browser console).
// This is the most basic debugging tool — you use it to confirm your code runs
// and to inspect variable values at any point in the program.
console.log("Hello, TypeScript!");
console.log("Hello, JavaScript!");
console.log("test");
// =============================================================================
// PRIMITIVE TYPES
// =============================================================================
// TypeScript adds "types" on top of JavaScript. A type tells the compiler what
// kind of value a variable is allowed to hold. The three most common types are:
//   string  — text values, e.g. "hello"
//   number  — any numeric value, e.g. 42 or 3.14
//   boolean — true or false
// STRING
// We declare a variable with `let` (which can be changed later) and tell TS
// it must always hold a string by writing `: string` after the variable name.
let name = "Tornike";
name = "marika"; // ✅ Allowed — still a string
// name = 123;   // ❌ TypeScript error: Type 'number' is not assignable to type 'string'
// NUMBER
// Works for both whole numbers (integers) and decimals (floats).
let age = 30;
// =============================================================================
// ARRAYS
// =============================================================================
// An array is an ordered list of values. In TypeScript you must say what TYPE
// the items inside the array are allowed to be.
// Shorthand syntax: write the type followed by []
// This array can ONLY contain numbers.
let numbers = [1, 2, 3, 4, 5];
// numbers.push("test"); // ❌ TypeScript error: "test" is a string, not a number
// Generic syntax: Array<type> — does the exact same thing, just written differently.
// Both styles are valid; pick whichever you find more readable.
let names = ["Tornike", "Marika", "Giorgi"];
// Now we use that template. TypeScript will check that person1 has exactly
// the properties defined in Person — no more, no less (unless marked optional).
const person1 = {
    name: "Tornike",
    age: 30,
};
// This object must match the User interface exactly.
const user1 = {
    name: "Tornike",
    age: 30,
};
// INLINE OBJECT TYPE
// For quick, one-off objects you do not need a named type or interface.
// You can write the shape directly next to the variable.
// Use this when the shape is simple and only needed in one place.
const car1 = {
    model: "Toyota",
    year: 2020,
};
// =============================================================================
// ENUMS
// =============================================================================
// An enum (enumeration) is a set of named constants. Instead of using raw
// numbers or strings scattered through your code, enums give meaningful names
// to a group of related values — making the code easier to read and less error-prone.
// NUMERIC ENUM
// By default, TypeScript assigns numbers starting from 0.
// Monday = 0, Tuesday = 1, Wednesday = 2, Thursday = 3
var WeekDays;
(function (WeekDays) {
    WeekDays[WeekDays["Monday"] = 0] = "Monday";
    WeekDays[WeekDays["Tuesday"] = 1] = "Tuesday";
    WeekDays[WeekDays["Wednesday"] = 2] = "Wednesday";
    WeekDays[WeekDays["Thursday"] = 3] = "Thursday";
})(WeekDays || (WeekDays = {}));
let day = WeekDays.Monday;
console.log(day); // Outputs: 0
// Using WeekDays.Monday is much clearer in code than writing the number 0 directly.
// STRING ENUM
// You can also assign explicit string values to each member.
// This is useful when the values need to be human-readable (e.g. in a database or API).
var Colors;
(function (Colors) {
    Colors["Red"] = "#FF0000";
    Colors["Green"] = "#00FF00";
    Colors["Blue"] = "#0000FF";
})(Colors || (Colors = {}));
let color = Colors.Red;
console.log(color); // Outputs: #FF0000
// =============================================================================
// SPECIAL TYPES
// =============================================================================
// ANY
// `any` turns off TypeScript's type checking for that variable.
// It can hold a string, number, boolean, object — anything.
// ⚠️  Avoid `any` when possible. It defeats the purpose of using TypeScript.
//     Only use it as a last resort or when migrating old JavaScript code.
let value = "Hello";
value = 42; // No error — any allows this
value = true; // No error — any allows this too
// UNION TYPE  ( | )
// A union type means the variable can be ONE OF several listed types.
// Here `id` can be a string, a number, OR null — but nothing else.
// This is much safer than `any` because the choices are still limited.
let id = "12345";
id = 12345; // ✅ number is allowed
id = null; // ✅ null is allowed
const user = {
    name: "Tornike",
    age: 30,
    street: "123 Main St",
    city: "Tbilisi",
    // Leaving out any of these four properties would cause a TypeScript error.
};
console.log(user);
// =============================================================================
// FUNCTIONS
// =============================================================================
// In TypeScript, functions can (and should) have typed parameters and return types.
// This helps catch bugs — e.g. accidentally passing a string where a number is expected.
// NAMED FUNCTION
// Syntax: function name(param: type, param: type): returnType { ... }
// This function takes two numbers and MUST return a number.
function add(x, y) {
    return x + y;
}
let result = add(12, 20);
console.log(result); // Outputs: 32
// ARROW FUNCTION — returns a value (string)
// Arrow functions are a shorter syntax for writing functions.
// `: string` after the parentheses is the return type.
const greeting = (name) => {
    return `Hello, ${name}!`; // Template literal — backticks allow embedding variables with ${}
};
console.log(greeting("tornike")); // Outputs: Hello, tornike!
// ARROW FUNCTION — void return type
// `void` means the function does NOT return any value.
// It just performs an action (here: printing to the console) and finishes.
const greeting2 = (name) => {
    console.log(`Hello, ${name}!`);
};
greeting2("marika"); // Outputs: Hello, marika!
// OPTIONAL PARAMETER  ( ? )
// Adding `?` after a parameter name makes it optional — the caller can skip it.
// Inside the function you must handle the case where it is `undefined`.
// Here we use a ternary: condition ? valueIfTrue : valueIfFalse
const greetUSer = (name, age) => {
    // If `age` was provided, use it; otherwise just return the name.
    return age ? `i am ${age} years old` : `${name}`;
};
console.log(greetUSer("tornike", 30)); // Outputs: i am 30 years old
console.log(greetUSer("tornike")); // Outputs: tornike  (age was skipped)
// DEFAULT PARAMETER
// You can give a parameter a default value using `= value`.
// If the caller does not pass that argument, the default is used automatically.
// This is different from optional (`?`) — a default always provides a fallback value.
function createUser(name, email = "test@example.com") {
    return {
        name, // shorthand for name: name
        email, // shorthand for email: email
    };
}
console.log(createUser("tornike"));
// Outputs: { name: 'tornike', email: 'test@example.com' }
// The email defaulted because we did not pass a second argument.
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4, 5, 6, 7, 8));
class PersonClass {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}
const personObj1 = new PersonClass("tornike", 30);
const personObj2 = new PersonClass("marika", 28);
const personObj3 = new PersonClass("giorgi", 25);
console.log(personObj1);
console.log(personObj1.greet());
console.log(personObj2);
console.log(personObj2.greet());
console.log(personObj3);
console.log(personObj3.greet());
//# sourceMappingURL=script.js.map