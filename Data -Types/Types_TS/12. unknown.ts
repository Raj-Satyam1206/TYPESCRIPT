// Similar to any, but safer.

let value1: unknown = "Hello";

//You cannot use it directly without checking its type.

let variable: unknown = "Hello";

if (typeof variable === "string") {
  console.log(variable.toUpperCase());
}
