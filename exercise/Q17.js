"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let guests = ["Ayesha", "Ali", "Sara", "Ahmed", "Bilal"];
console.log("Sorry, I can invite only two people for dinner.");
while (guests.length > 2) {
    let removedGuest = guests.pop();
    console.log("Sorry " + removedGuest + ", I can’t invite you to dinner.");
}
for (let guest of guests) {
    console.log("Dear " + guest + ", you’re still invited to dinner.");
}
guests.pop();
guests.pop();
console.log("Final guest list:", guests);
//# sourceMappingURL=Q17.js.map