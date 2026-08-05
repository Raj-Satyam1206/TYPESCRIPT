/*
===========================================================
                RETURN TYPES
===========================================================

A function may return

✔ number
✔ string
✔ boolean
✔ object
✔ array
✔ void

*/

// Number

function multiply(a: number, b: number): number {
  return a * b;
}

// String

function greet(name: string): string {
  return `Hello ${name}`;
}

// Boolean

function isAdult(age: number): boolean {
  return age >= 18;
}

// Object

function createUser(name: string): { name: string } {
  return {
    name,
  };
}

// Array

function getMarks(): number[] {
  return [90, 80, 70];
}
