/*
===========================================================
        OVERLOADING vs UNION TYPES
===========================================================

Sometimes overloads are unnecessary.

A union type can be simpler.

*/

// Union Type

function print(value: string | number): void {
  console.log(value);
}

print(100);

print("Hello");

// Better use Overloading when
// return types differ.

function format(value: number): number;

function format(value: string): string;

function format(value: string | number) {
  if (typeof value === "number") {
    return value * 100;
  }

  return value.toUpperCase();
}

const a = format(10);

const b = format("typescript");

console.log(a);

console.log(b);
