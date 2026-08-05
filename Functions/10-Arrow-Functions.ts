/*
===========================================================
                ARROW FUNCTIONS
===========================================================

Arrow functions are a shorter syntax
for writing functions.

*/

// Normal Function

function square(num: number): number {
  return num * num;
}

// Arrow Function

const squareArrow = (num: number): number => {
  return num * num;
};

console.log(squareArrow(5));

// Single line

const cube1 = (num: number): number => num * num * num;

console.log(cube1(3));
