/*
===========================================================
                FUNCTION TYPES
===========================================================

Functions themselves can have types.

Syntax

(parameterTypes) => returnType

*/

let operation: (a: number, b: number) => number;

operation = (x, y) => x + y;

console.log(operation(5, 6));

// Wrong

/*
operation = (x,y) => "Hello";

Error

string is not assignable to number

*/

// Another example

let greet1: (name: string) => string;

greet1 = (name) => `Hello ${name}`;

console.log(greet("Satyam"));
