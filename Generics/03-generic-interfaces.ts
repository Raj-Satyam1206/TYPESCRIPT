/**
 * Generic Interfaces
 */

interface ApiResponse<T> {
  success: boolean;

  data1: T;
}

/**
 * User Response
 */

interface User {
  id: number;

  name: string;
}

const userResponse: ApiResponse<User> = {
  success: true,

  data1: {
    id: 1,
    name: "Satyam",
  },
};

console.log(userResponse);

/**
 * Product Response
 */

interface Product {
  id: number;

  price: number;
}

const productResponse: ApiResponse<Product> = {
  success: true,

  data1: {
    id: 100,
    price: 25000,
  },
};

console.log(productResponse);

/**
 * Same interface
 * Different data type.
 */
