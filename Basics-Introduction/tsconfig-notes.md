# tsconfig.json

A tsconfig.json file tells the TypeScript compiler how to compile a project.

Instead of writing compiler options every time,
we write them once inside tsconfig.json.

Generate it using

```bash
tsc --init
```

Example

```json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "commonjs",
    "strict": true
  }
}
```

Meaning

target
→ Which JavaScript version should be generated?

module
→ Which module system should be used?

strict
→ Enable all strict type checking rules.

A tsconfig.json file is generally created once for an entire project.
