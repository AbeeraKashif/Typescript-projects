"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let guests = ["Ayesha", "Ali", "Sara"];
console.log("Good news! We found a bigger dinner table.");
guests.unshift("Bilal");
guests.splice(Math.floor(guests.length / 2), 0, "Ahmed");
guests.push("Fatima");
for (let guest of guests) {
    console.log("Dear " + guest + ", you are invited to dinner.");
}
//# sourceMappingURL=Q16.js.map