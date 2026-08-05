/*
===========================================================
            DEFAULT PARAMETERS
===========================================================

Default parameters automatically receive a value
if one isn't provided.

*/

function greet(name: string, city: string = "Delhi") {
  return `${name} lives in ${city}`;
}

console.log(greet("Satyam"));

console.log(greet("Satyam", "Patna"));

/*
Difference

Optional

city?: string

Result

undefined


Default

city = "Delhi"

Result

Delhi

*/
