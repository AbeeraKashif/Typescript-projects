"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let magicians = ["Ali", "Sara", "Omar", "Ayesha"];
function showMagicians(names) {
    names.forEach(name => console.log(name));
}
function makeGreat(names) {
    for (let i = 0; i < names.length; i++) {
        names[i] = "the Great " + names[i];
    }
}
makeGreat(magicians);
console.log("Great magicians:");
showMagicians(magicians);
//# sourceMappingURL=Q42.js.map