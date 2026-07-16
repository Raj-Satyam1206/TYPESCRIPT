# Type Inference and Type Annotations

TypeScript determines types in two ways.

## Type Annotation

You explicitly specify the type.

Example

```ts
let age: number = 25;
```

---

## Type Inference

TypeScript automatically infers the type.

Example

```ts
let age = 25;
```

---

## Which One Should You Use?

Prefer inference whenever the type is obvious.

Use annotations for

- Function parameters
- Function return types (when helpful)
- Public APIs
- Complex objects
- When readability improves

---

## Files

| File                | Description             |
| ------------------- | ----------------------- |
| type-inference.ts   | Inference examples      |
| type-annotations.ts | Annotation examples     |
| comparison.ts       | Side-by-side comparison |
