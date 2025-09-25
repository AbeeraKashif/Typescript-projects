let car: string = "subaru";
let age: number = 20;
let fruits: string[] = ["apple", "banana", "mango"];

console.log("Is car == 'subaru'? I predict True.");
console.log(car == "subaru");

console.log("Is car != 'toyota'? I predict True.");
console.log(car != "toyota");

console.log("Is car.toLowerCase() == 'subaru'? I predict True.");
console.log(car.toLowerCase() == "subaru");

// Numerical tests
console.log("Is age == 20? I predict True.");
console.log(age == 20);

console.log("Is age != 30? I predict True.");
console.log(age != 30);

console.log("Is age > 18? I predict True.");
console.log(age > 18);

console.log("Is age < 18? I predict False.");
console.log(age < 18);

console.log("Is age >= 20? I predict True.");
console.log(age >= 20);

console.log("Is age <= 19? I predict False.");
console.log(age <= 19);

console.log("Is age > 18 && age < 25? I predict True.");
console.log(age > 18 && age < 25);

console.log("Is age < 18 || age > 25? I predict False.");
console.log(age < 18 || age > 25);

console.log("Is 'mango' in fruits? I predict True.");
console.log(fruits.includes("mango"));

console.log("Is 'grape' not in fruits? I predict True.");
console.log(!fruits.includes("grape"));
