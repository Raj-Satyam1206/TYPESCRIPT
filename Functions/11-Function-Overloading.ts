/*
===========================================================
            FUNCTION OVERLOADING
===========================================================

Function overloading allows one function
to have multiple valid signatures.

The implementation remains only ONE.

*/

// Overload Signatures

function add6(a: number, b: number): number;

function add6(a: string, b: string): string;

// Implementation

function add6(a: any, b: any): any {
  return a + b;
}

console.log(add6(10, 20));

console.log(add6("Hello ", "World"));

// Another example

function search(id: number): string;

function search(name: string): string;

function search(value: any): string {
  if (typeof value === "number") {
    return `Searching ID ${value}`;
  }

  return `Searching Name ${value}`;
}

console.log(search(101));

console.log(search("Satyam"));
