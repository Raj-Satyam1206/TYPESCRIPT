/**
 * keyof + Generics
 */

interface Employee {
  id: number;

  name: string;

  salary: number;
}

function getValue<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const emp1 = {
  id: 101,

  name: "Rahul",

  salary: 50000,
};

console.log(getValue(emp1, "name"));

console.log(getValue(emp1, "salary"));

/**
 * Invalid
 */

// getValue(emp,"age");

/**
 * TypeScript immediately reports error.
 */
