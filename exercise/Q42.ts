let magicians: string[] = ["Ali", "Sara", "Omar", "Ayesha"];

function showMagicians(names: string[]) {
  names.forEach(name => console.log(name)); 
}
function makeGreat(names: string[]) {
  for (let i = 0; i < names.length; i++) {
    names[i] = "the Great " + names[i];
  }
}

makeGreat(magicians);

console.log("Great magicians:");
showMagicians(magicians);

