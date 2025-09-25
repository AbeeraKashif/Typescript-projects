"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let magicians = ["Ali", "Sara", "Omar", "Ayesha"];
function showMagicians(names) {
    names.forEach(name => console.log(name));
}
function makeGreat(names) {
    return names.map(name => "the Great " + name);
}
console.log("Original magicians:");
showMagicians(magicians);
let greatMagicians = makeGreat([...magicians]);
console.log("\nGreat magicians:");
showMagicians(greatMagicians);
console.log("\nStill original magicians:");
showMagicians(magicians);
//# sourceMappingURL=Q43.js.map