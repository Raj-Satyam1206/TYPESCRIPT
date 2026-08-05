/*
===========================================================
            OPTIONAL PARAMETERS
===========================================================

Optional parameters use

?

Syntax

parameter?: type

*/

function greet(name: string, city?: string) {
  if (city) {
    return `${name} lives in ${city}`;
  }

  return `Hello ${name}`;
}

console.log(greet("Satyam"));

console.log(greet("Satyam", "Patna"));

/*
Rules

✔ Optional parameters come after required parameters.

Correct

function demo(name:string, age?:number)

Wrong

function demo(age?:number, name:string)

*/
