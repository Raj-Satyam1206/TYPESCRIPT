# TypeScript vs JavaScript

| JavaScript                    | TypeScript                    |
| ----------------------------- | ----------------------------- |
| Dynamically Typed             | Statically Typed              |
| Runs directly                 | Must be compiled              |
| No compile-time type checking | Compile-time type checking    |
| Easier to start               | Better for large applications |
| More runtime errors           | Fewer runtime errors          |

Example

JavaScript

```js
let price = 100;

price = "One Hundred";
```

No error.

TypeScript

```ts
let price: number = 100;

price = "One Hundred";
```

Compile Error

Reason

TypeScript knows that price should always be a number.
