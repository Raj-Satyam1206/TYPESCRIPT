/**
 * Generic Constraints
 *
 * Sometimes we don't want every type.
 *
 * We only want objects having
 * specific properties.
 */

interface Length {
  length: number;
}

function printLength<T extends Length>(item: T) {
  console.log(item.length);
}

printLength("Hello");

printLength([1, 2, 3]);

printLength({ length: 50 });

/**
 * This will fail
 */

// printLength(100);

/**
 * Number doesn't have length.
 */
