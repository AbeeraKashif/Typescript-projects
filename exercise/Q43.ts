let magicians: string[] = ["Ali", "Sara", "Omar", "Ayesha"];

function showMagicians(names: string[]) {
  names.forEach(name => console.log(name));
}

function makeGreat(names: string[]): string[] {
  return names.map(name => "the Great " + name);
}

console.log("Original magicians:");
showMagicians(magicians);
let greatMagicians = makeGreat([...magicians]);

console.log("\nGreat magicians:");
showMagicians(greatMagicians);

console.log("\nStill original magicians:");
showMagicians(magicians);

