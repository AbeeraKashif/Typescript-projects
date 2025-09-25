let places: string[] = ["Makkah", "Paris", "Tokyo", "Istanbul", "Maldives"];

console.log("Original order:", places);

console.log("Alphabetical order:", [...places].sort());

console.log("Still original order:", places);

console.log("Reverse alphabetical order:", [...places].sort().reverse());

console.log("Still original order:", places);

places.reverse();
console.log("Reversed order:", places);

places.reverse();
console.log("Back to original order:", places);

places.sort();
console.log("Sorted alphabetically:", places);

places.sort().reverse();
console.log("Sorted in reverse order:", places);

