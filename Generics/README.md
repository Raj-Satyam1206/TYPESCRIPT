# TypeScript Generics

Generics allow us to write reusable, flexible, and type-safe code. Instead of writing separate functions or classes for every data type, we write one generic implementation that works with many types while preserving full type checking.

---

# What is a Generic?

A generic is a placeholder for a type.

Example:

```ts
function identity<T>(value: T): T {
  return value;
}
```

Here `T` is not a real type like `string` or `number`. It is a placeholder that TypeScript replaces with the actual type when the function is used.

---

# Why Generics?

Without generics:

```ts
function identityNumber(value: number): number {
  return value;
}

function identityString(value: string): string {
  return value;
}
```

You need one function for every type.

With generics:

```ts
function identity<T>(value: T): T {
  return value;
}
```

One function works for every type.

---

# Generic Functions

Generic functions preserve the input type in the output.

```ts
function first<T>(arr: T[]): T {
  return arr[0];
}
```

---

# Generic Interfaces

Interfaces can also be generic.

```ts
interface ApiResponse<T> {
  success: boolean;
  data: T;
}
```

The same interface can represent many response types.

---

# Generic Classes

Classes can work with any data type.

```ts
class Storage<T> {
  private items: T[] = [];

  add(item: T) {
    this.items.push(item);
  }
}
```

Create different instances:

- `Storage<number>`
- `Storage<string>`
- `Storage<User>`

---

# Generic Constraints

Sometimes we don't want every type.

```ts
function print<T extends { length: number }>(item: T) {
  console.log(item.length);
}
```

Only values with a `length` property are allowed.

---

# keyof with Generics

`keyof` ensures only valid property names are accepted.

```ts
function getValue<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}
```

Trying to access a property that doesn't exist results in a compile-time error.

---

# Multiple Generic Types

A function can use more than one generic parameter.

```ts
function pair<T, U>(a: T, b: U) {
  return { a, b };
}
```

Useful for combining different types safely.

---

# Default Generic Types

Provide a fallback type if none is specified.

```ts
interface Box<T = string> {
  value: T;
}
```

If no type argument is given, `T` defaults to `string`.

---

# Utility Types

Many built-in utility types are themselves generic.

Examples include:

- `Partial<T>`
- `Required<T>`
- `Readonly<T>`
- `Pick<T, K>`
- `Omit<T, K>`
- `Record<K, T>`

Understanding generics makes these utility types much easier to understand.

---

# Real-World Uses

Generics are heavily used in:

- React (`useState<T>()`, `useRef<T>()`)
- Axios (`AxiosResponse<T>`)
- Fetch wrappers
- Express middleware
- NestJS
- Angular services
- Repository patterns
- Collections (Stack, Queue, Map)

---

# Advantages

- Eliminates duplicate code.
- Improves code reusability.
- Provides strong type safety.
- Enables better IntelliSense.
- Catches errors during compilation.
- Makes APIs flexible and expressive.

---

# Best Practices

- Use meaningful generic names (`T`, `K`, `V`, `U`, or descriptive names like `TData` when appropriate).
- Add constraints with `extends` when required.
- Let TypeScript infer generic types whenever possible.
- Avoid unnecessary explicit generic arguments.
- Keep generic APIs simple and focused.

---

# Topics Covered

- ✅ Why Generics
- ✅ Generic Functions
- ✅ Generic Interfaces
- ✅ Generic Classes
- ✅ Generic Constraints
- ✅ `keyof` with Generics
- ✅ Multiple Generic Parameters
- ✅ Default Generic Types
- ✅ Utility Types Based on Generics
- ✅ Real-World Examples

After mastering generics, you'll find it much easier to understand advanced TypeScript libraries, React hooks, API clients, and enterprise codebases because generics are used extensively throughout the TypeScript ecosystem.
