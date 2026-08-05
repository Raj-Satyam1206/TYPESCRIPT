/**
 * ==========================================
 * WHY DO WE NEED GENERICS?
 * ==========================================
 *
 * Imagine you write a function that returns
 * whatever value you pass into it.
 */

// Without Generics

function identityNumber(value: number): number {
  return value;
}

console.log(identityNumber(10));

// Works only for numbers

// Need another function for string

function identityString(value: string): string {
  return value;
}

console.log(identityString("Hello"));

// Another function for boolean

function identityBoolean(value: boolean): boolean {
  return value;
}

console.log(identityBoolean(true));

/**
 * This becomes repetitive.
 *
 * Can we write ONE function that works
 * for every data type?
 *
 * YES.
 *
 * That's where Generics come in.
 */

function identity<T>(value: T): T {
  return value;
}

console.log(identity<number>(20));
console.log(identity<string>("TypeScript"));
console.log(identity<boolean>(true));

/**
 * T means "Type".
 *
 * It is a placeholder.
 *
 * TypeScript replaces T with the actual type.
 */
