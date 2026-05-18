"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let city = "tbilisi";
let age = 24;
let isStudent = true;
let numArr = [1, 2, 3, 4, 5];
let favFoods = ["pizza", "sushi", "burger", "pasta", "salad"];
favFoods.push("ice cream");
console.log(favFoods);
let person1 = {
    name: "John",
    age: 30,
};
let car1 = {
    model: "Toyota",
    year: 2020,
};
let obj = {
    title: "harry potter",
    pages: 500
};
var Days;
(function (Days) {
    Days[Days["Monday"] = 0] = "Monday";
    Days[Days["Tuesday"] = 1] = "Tuesday";
    Days[Days["Wednesday"] = 2] = "Wednesday";
    Days[Days["Thursday"] = 3] = "Thursday";
    Days[Days["Friday"] = 4] = "Friday";
})(Days || (Days = {}));
var Colors;
(function (Colors) {
    Colors["white"] = "#fff";
    Colors["black"] = "#000000ff";
    Colors["red"] = "#ff0000ff";
})(Colors || (Colors = {}));
let any = "five";
any = 5;
let isAlive = "yes";
isAlive = null;
let user = {
    name: "tas",
    age: 35,
    city: "tbilisi",
    floor: 12
};
function multiply(a, b) {
    return a * b;
}
console.log(multiply(2, 3));
function welcome(name) {
    return `welcome ${name}`;
}
console.log(welcome("obama"));
function optional(age) {
    return age ? `u are ${age} years old` : `no age given`;
}
console.log(optional());
console.log(optional(50));
class PersonName {
    name;
    constructor(name) {
        this.name = name;
    }
    greet() {
        return `hello mr ${this.name}`;
    }
}
const person10 = new PersonName("nika");
console.log(person10.greet());
//# sourceMappingURL=exercise.js.map