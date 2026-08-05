/**
 * Generic Functions
 */

function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

const firstNumber = getFirstElement([10, 20, 30]);

console.log(firstNumber);

const firstString = getFirstElement(["Apple", "Banana"]);

console.log(firstString);

const firstBoolean = getFirstElement([true, false]);

console.log(firstBoolean);

/**
 * TypeScript automatically infers
 * the generic type.
 */

const val1 = getFirstElement(["A", "B", "C"]);

// value is string

/**
 * Explicit Generic
 */

const age5 = getFirstElement<number>([22, 25, 30]);

console.log(age);
