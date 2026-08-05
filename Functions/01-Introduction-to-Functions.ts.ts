/*
===========================================================
        INTRODUCTION TO FUNCTIONS IN TYPESCRIPT
===========================================================

A function is a reusable block of code that performs a
specific task.

Think of a function like a coffee machine.

Input  ---> Function ---> Output

You provide inputs (parameters),
the function processes them,
and returns an output.

Functions help us:

✔ Avoid repeating code
✔ Improve readability
✔ Organize programs
✔ Make debugging easier

Syntax:

function functionName(parameters): ReturnType {
    // code
}

*/

// ----------------------
// Example 1
// ----------------------

function greet() {
  console.log("Hello World");
}

greet();

// ----------------------
// Example 2
// ----------------------

function add2(a: number, b: number): number {
  return a + b;
}

console.log(add2(10, 20));

// ----------------------
// Example 3
// ----------------------

function welcome(name: string): string {
  return `Welcome ${name}`;
}

console.log(welcome("Satyam"));

/*
Output

Hello World
30
Welcome Satyam

*/
