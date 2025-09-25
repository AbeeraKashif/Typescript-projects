"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let guests = ["Ayesha", "Ali", "Sara"];
let notComing = "Sara";
console.log(notComing + " can’t make it to dinner.");
let newGuest = "Ahmed";
guests[guests.indexOf(notComing)] = newGuest;
for (let guest of guests) {
    console.log("Dear " + guest + ", you are invited to dinner.");
}
//# sourceMappingURL=Q15.js.map