# TypeScript Basics

This folder contains my notes and examples while learning TypeScript.

## What is TypeScript?

TypeScript is a programming language developed by Microsoft.

It is a superset of JavaScript.

This means:

JavaScript + Extra Features = TypeScript

Any valid JavaScript code is also valid TypeScript.

The biggest feature of TypeScript is Static Type Checking.

Instead of finding many errors while running the program,
TypeScript finds many mistakes before the program runs.

Example:

JavaScript

let age = 25;
age = "Twenty Five";

JavaScript allows this.

TypeScript

let age: number = 25;
age = "Twenty Five";

TypeScript immediately reports an error.

---

Important:

TypeScript is NOT understood directly by browsers or Node.js.

It must first be converted (compiled) into JavaScript.

.ts
│
▼
TypeScript Compiler (tsc)
│
▼
.js
│
▼
Browser / Node.js

---

Development Flow

Write TypeScript
↓
Compile using tsc
↓
Generate JavaScript
↓
Run JavaScript

---

## Why does TypeScript compile to JavaScript?

Browsers understand only JavaScript.

Node.js also executes JavaScript.

Therefore, TypeScript must be converted into JavaScript first.

---

## Does TypeScript make JavaScript faster?

No.

It only improves the development experience by catching mistakes early.

The generated JavaScript runs at essentially the same speed as equivalent handwritten JavaScript.

---

## Does TypeScript stop compilation if there are errors?

Not always.

By default:

It reports type errors.
It often still generates the JavaScript file.
That JavaScript can still run if it is syntactically valid.

This is why you may see type errors in your editor but still get a .js file after running tsc.
