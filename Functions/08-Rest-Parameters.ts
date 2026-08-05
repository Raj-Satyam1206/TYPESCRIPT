/*
===========================================================
                REST PARAMETERS
===========================================================

Rest parameters allow any number of arguments.

Syntax

...parameter: Type[]

*/

function add5(...numbers: number[]): number {
  let sum = 0;

  for (const num of numbers) {
    sum += num;
  }

  return sum;
}

console.log(add5(10, 20));

console.log(add5(10, 20, 30));

console.log(add5(10, 20, 30, 40, 50));

/*

numbers becomes

[10,20,30]

inside the function.

*/
