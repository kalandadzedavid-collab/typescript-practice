let city: string = "tbilisi"
let age: number = 24
let isStudent: boolean = true

let numArr: number[] = [1, 2, 3, 4, 5]
let favFoods: string[] = ["pizza", "sushi", "burger", "pasta", "salad"]

favFoods.push("ice cream")
console.log(favFoods)

type Person = {
    name: string,
    age: number,
}

let person1: Person = {
    name: "John",
    age: 30,
}

interface Car {
    model: string,
    year: number,
}

let car1: Car = {
    model: "Toyota",
    year: 2020,
}

let obj: {title: string, pages: number} = {
    title: "harry potter",
    pages: 500
}

enum Days {
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday
}

enum Colors {
    white = "#fff",
    black = "#000000ff",
    red = "#ff0000ff"
}

let any: string | number = "five"
any = 5

let isAlive: string | null = "yes"
isAlive = null

type personDetails = {name: string, age: number}
type addressDetails = {city: string, floor: number}

type userProfile = personDetails & addressDetails

let user: userProfile = {
    name: "tas",
    age: 35,
    city: "tbilisi",
    floor: 12
}

function multiply(a: number, b: number): number {
    return a * b
}

console.log(multiply(2, 3))

function welcome(name: string): string {
    return `welcome ${name}`
}

console.log(welcome("obama"))

function optional(age?: number): string {
    return age ? `u are ${age} years old` : `no age given`
}

console.log(optional())
console.log(optional(50))

class PersonName {
    name: string

    constructor(name: string){
        this.name = name
    }

    greet(): string {
        return `hello mr ${this.name}`
    }
}

const person10 = new PersonName("nika")

console.log(person10.greet())