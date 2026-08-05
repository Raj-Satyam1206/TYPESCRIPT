/*
===========================================================
            FUNCTION PARAMETER TYPES
===========================================================

TypeScript allows us to define the type of every parameter.

Syntax

parameterName: Type

*/

function add1(a: number, b: number): number {
  return a + b;
}

console.log(add1(5, 8));

// Correct

add1(100, 200);

// Wrong

// add("100", "200");
// Error

// Multiple parameter types

function userInfo(name: string, age: number) {
  console.log(name);
  console.log(age);
}

userInfo("Satyam", 25);

/*
Benefits

✔ Prevents invalid inputs

✔ Better IntelliSense

✔ Easier debugging

✔ Safer code

*/
