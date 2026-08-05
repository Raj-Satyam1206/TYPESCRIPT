# Functions in TypeScript

Functions are one of the most fundamental building blocks of TypeScript. They allow you to write reusable, organized, and type-safe code. TypeScript extends JavaScript functions by adding static type checking, making your code more reliable and easier to maintain.

---

# Folder Structure

```text
Functions/
│
├── 01-Introduction-to-Functions.ts
├── 02-Function-Parameter-Types.ts
├── 03-Return-Types.ts
├── 04-Type-Inference.ts
├── 05-Void-Functions.ts
├── 06-Optional-Parameters.ts
├── 07-Default-Parameters.ts
├── 08-Rest-Parameters.ts
├── 09-Function-Types.ts
├── 10-Arrow-Functions.ts
├── 11-Function-Overloading.ts
├── 12-Overloading-vs-Union-Types.ts
└── README.md
```

---

# Topics Covered

## 1. Introduction to Functions

Learn what functions are, why they are used, and how they improve code reuse and readability.

---

## 2. Function Parameter Types

Understand how TypeScript lets you define the expected type of each parameter, preventing invalid inputs at compile time.

---

## 3. Return Types

Explore how to specify what a function should return, including primitive values, arrays, objects, and `void`.

---

## 4. Type Inference

See how TypeScript can automatically infer return types, while also learning when explicit return types are preferable.

---

## 5. Void Functions

Understand functions that perform actions without returning a value, such as logging or updating the UI.

---

## 6. Optional Parameters

Learn how to make parameters optional using `?`, when to use them, and the rule that optional parameters must come after required ones.

---

## 7. Default Parameters

Provide sensible fallback values for parameters and compare them with optional parameters.

---

## 8. Rest Parameters

Accept a variable number of arguments using the rest operator (`...`) and work with them as arrays.

---

## 9. Function Types

Treat functions as values by defining their parameter and return types. This is commonly used when passing callbacks or assigning functions to variables.

---

## 10. Arrow Functions

Use the modern ES6 arrow syntax for cleaner and shorter function definitions, while understanding how it differs from regular functions.

---

## 11. Function Overloading

Define multiple valid function signatures with a single implementation. Overloading provides better type safety and improves IntelliSense.

---

## 12. Function Overloading vs Union Types

Learn when a simple union type is sufficient and when function overloading is the better choice.

---

# Learning Path

```
Introduction
      ↓
Parameter Types
      ↓
Return Types
      ↓
Type Inference
      ↓
Void Functions
      ↓
Optional Parameters
      ↓
Default Parameters
      ↓
Rest Parameters
      ↓
Function Types
      ↓
Arrow Functions
      ↓
Function Overloading
      ↓
Overloading vs Union Types
```

---

# Best Practices

- Always specify parameter types.
- Prefer explicit return types for exported or public functions.
- Use `void` for functions that perform actions only.
- Use optional parameters only when a value is genuinely optional.
- Use default parameters when a sensible fallback exists.
- Use rest parameters for variable-length argument lists.
- Prefer union types for simple cases.
- Use function overloading when parameter combinations or return types differ.
- Keep functions focused on a single responsibility.

---

# After Completing This Folder

You will be comfortable with:

- Writing strongly typed functions.
- Using parameter and return types effectively.
- Leveraging TypeScript's type inference.
- Working with optional, default, and rest parameters.
- Defining function types and callbacks.
- Writing concise arrow functions.
- Designing overloaded APIs with proper type safety.
- Choosing between union types and function overloads based on the problem.

This folder establishes a strong foundation for writing scalable TypeScript code and prepares you for advanced topics such as generics, asynchronous programming, decorators, and design patterns.
