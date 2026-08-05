/**
 * Multiple Generic Types
 */

function createPair<T, U>(first: T, second: U) {
  return {
    first,

    second,
  };
}

const pair1 = createPair<number, string>(10, "Apple");

console.log(pair1);

const pair2 = createPair<boolean, number>(true, 500);

console.log(pair2);
