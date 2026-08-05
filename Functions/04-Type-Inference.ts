/*
===========================================================
                TYPE INFERENCE
===========================================================

TypeScript can automatically detect return types.

*/

function square1(num: number) {
  return num * num;
}

/*
TS automatically infers

(number) => number

*/

function message1(name: string) {
  return `Hello ${name}`;
}

/*
Inferred return type

string

*/

// Explicit return type

function cube(num: number): number {
  return num * num * num;
}

/*

Best Practice

Explicit return types improve readability,
especially in large projects.

*/
