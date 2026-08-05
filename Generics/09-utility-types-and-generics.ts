/**
 * Utility Types internally use Generics.
 */

interface User {
  id: number;

  name: string;

  email: string;
}

/**
 * Partial
 */

const user: Partial<User> = {
  name: "Satyam",
};

/**
 * Required
 */

const user4: Required<User> = {
  id: 1,

  name: "Satyam",

  email: "abc@gmail.com",
};

/**
 * Readonly
 */

const user3: Readonly<User> = {
  id: 1,

  name: "Rahul",

  email: "abc@gmail.com",
};

// user3.name="Amit"; ❌

console.log(user);

console.log(user4);

console.log(user3);
