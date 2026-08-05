/**
 * Default Generic Types
 */

interface Box<T = string> {
  value: T;
}

const box1: Box = {
  value: "Hello",
};

/**
 * Uses default string.
 */

const box2: Box<number> = {
  value: 100,
};

console.log(box1);

console.log(box2);
