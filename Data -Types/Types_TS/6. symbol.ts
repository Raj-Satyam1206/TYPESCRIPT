// Creates a unique identifier.

let id1: symbol = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2);

//Even if two symbols have the same description, they are different.
