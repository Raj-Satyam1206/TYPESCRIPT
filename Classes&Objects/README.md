# 📘 Classes & Objects in TypeScript

> A complete guide to Object-Oriented Programming (OOP) in TypeScript.

---

# 📖 Introduction

Object-Oriented Programming (OOP) is one of the most widely used programming paradigms for building scalable, reusable, and maintainable applications.

TypeScript provides excellent support for OOP by extending JavaScript with features such as:

- Classes
- Objects
- Constructors
- Access Modifiers
- Inheritance
- Interfaces
- Abstract Classes
- Getters & Setters
- Static Members
- Readonly Properties

These features help developers write cleaner, more organized, and more maintainable code.

This folder is designed to teach **Classes and Objects in TypeScript from scratch**, starting with the absolute basics and progressing to advanced concepts with practical examples.

---

# 🎯 Learning Objectives

After completing this folder, you will be able to:

- Understand Object-Oriented Programming concepts.
- Create and use classes and objects.
- Initialize objects using constructors.
- Understand the purpose of the `this` keyword.
- Control accessibility using access modifiers.
- Write concise constructors using parameter properties.
- Protect immutable data using `readonly`.
- Use getters and setters for encapsulation.
- Create class-level properties and methods using `static`.
- Reuse code using inheritance.
- Override parent class methods.
- Create abstract base classes.
- Implement interfaces in classes.
- Design scalable and reusable TypeScript applications.

---

# 📚 Prerequisites

Before starting this folder, you should already know:

- Variables
- Data Types
- Operators
- Functions
- Objects
- Arrays
- Interfaces
- Type Aliases
- Basic TypeScript Syntax

If not, complete those topics first.

---

# 🤔 What is Object-Oriented Programming?

Object-Oriented Programming (OOP) is a way of organizing code by grouping **data (properties)** and **behavior (methods)** together inside objects.

Instead of writing unrelated variables and functions everywhere, OOP models real-world entities such as:

- Student
- Employee
- Car
- Bank Account
- Mobile
- Animal

Each object contains:

- Data (Properties)
- Behavior (Methods)

Example:

```
Student

Properties
-----------
Name
Age
College

Methods
-----------
Study()
Sleep()
AttendClass()
```

---

# 🏗 Why Do We Need Classes?

Imagine creating information for 1000 students without classes.

```typescript
let student1Name = "Rahul";
let student1Age = 20;

let student2Name = "Satyam";
let student2Age = 22;

let student3Name = "Aman";
let student3Age = 21;

// ...
```

Eventually you'll have thousands of variables.

This quickly becomes difficult to maintain.

Instead, create one class:

```typescript
class Student {}
```

Then create multiple objects.

```
Student

↓

student1

student2

student3

student4

...

student1000
```

One blueprint.

Unlimited objects.

---

# 🏠 Real-Life Analogy

Imagine a house builder.

First, the architect creates a blueprint.

```
Blueprint

↓

House Design
```

Then multiple houses are built.

```
House 1

House 2

House 3

House 4
```

The blueprint is the **Class**.

Each house is an **Object**.

---

# 🧱 Class vs Object

| Class                            | Object                 |
| -------------------------------- | ---------------------- |
| Blueprint                        | Actual Instance        |
| Defines properties and methods   | Contains actual values |
| Doesn't store user-specific data | Stores actual data     |
| Created using `class`            | Created using `new`    |
| Example: Student                 | Example: student1      |

---

# 🧠 Learning Flow

Always learn the topics in this order.

```
Classes
      ↓
Objects
      ↓
Properties
      ↓
Methods
      ↓
Constructors
      ↓
this Keyword
      ↓
Access Modifiers
      ↓
Parameter Properties
      ↓
Readonly
      ↓
Getters & Setters
      ↓
Static Members
      ↓
Inheritance
      ↓
Method Overriding
      ↓
Abstract Classes
      ↓
Implementing Interfaces
```

Each topic builds on the previous one.

---

# 📖 Topics Covered

## 1. Introduction to Classes

Learn:

- What is a class?
- Why do we need classes?
- Blueprint analogy
- Class syntax
- Real-world examples

---

## 2. Creating Objects

Learn:

- What is an object?
- `new` keyword
- Memory allocation
- Multiple objects

---

## 3. Properties and Methods

Learn:

Properties

```
Store Data
```

Methods

```
Perform Actions
```

Example

```
Student

Properties

Name

Age

Methods

Study()

Sleep()
```

---

## 4. Constructors

Learn:

- Default Constructor
- Parameterized Constructor
- Object Initialization
- Constructor Execution

---

## 5. `this` Keyword

Understand:

```
this

↓

Current Object
```

One of the most important concepts in OOP.

---

## 6. Access Modifiers

Learn:

```
public

private

protected
```

Control who can access class members.

---

## 7. Parameter Properties

Reduce constructor boilerplate.

Instead of

```typescript
name: string;

constructor(name: string) {
    this.name = name;
}
```

Use

```typescript
constructor(public name: string) {}
```

Cleaner and more concise.

---

## 8. Readonly Properties

Protect values that should never change.

Examples

- Aadhaar Number
- Employee ID
- Roll Number
- PAN Number

---

## 9. Getters & Setters

Control

- Reading
- Writing

Useful for

- Validation
- Security
- Encapsulation

---

## 10. Static Members

Belong to the class itself.

Examples

- Company Name
- School Name
- Student Count
- Utility Methods

---

## 11. Inheritance

Reuse code.

```
Animal

↓

Dog

↓

German Shepherd
```

Avoids code duplication.

---

## 12. Method Overriding

Allows child classes to replace parent behavior.

Example

```
Animal

↓

Sound()

↓

Dog

↓

Bark()
```

---

## 13. Abstract Classes

Create incomplete parent classes.

Cannot create objects directly.

Useful when some behavior is common while some must be implemented by child classes.

---

## 14. Implementing Interfaces

Force classes to follow a contract.

Example

```
Payment

↓

pay()

↓

UPI

Credit Card

Net Banking
```

Every payment method must implement `pay()`.

---

# 🧩 Relationships Between Concepts

```
Class
   │
   ├── Properties
   ├── Methods
   ├── Constructor
   └── Objects
            │
            ▼
Access Modifiers
            │
            ▼
Readonly
            │
            ▼
Getter / Setter
            │
            ▼
Static Members
            │
            ▼
Inheritance
            │
            ▼
Method Overriding
            │
            ▼
Abstract Classes
            │
            ▼
Interfaces
```

---

# 💼 Real-Life Mapping

| TypeScript Concept | Real-Life Example   |
| ------------------ | ------------------- |
| Class              | House Blueprint     |
| Object             | Constructed House   |
| Constructor        | House Construction  |
| Property           | Color, Rooms        |
| Method             | Open Door           |
| this               | Current House       |
| public             | Living Room         |
| private            | Locker              |
| protected          | Family Room         |
| readonly           | Aadhaar Number      |
| Getter             | View Balance        |
| Setter             | Deposit Money       |
| static             | Company Name        |
| Inheritance        | Animal → Dog        |
| Override           | Dog changes sound() |
| Abstract Class     | Employee            |
| Interface          | Job Contract        |

---

# ⭐ Keywords Used

| Keyword     | Purpose                              |
| ----------- | ------------------------------------ |
| class       | Create a class                       |
| new         | Create an object                     |
| constructor | Initialize objects                   |
| this        | Current object                       |
| public      | Accessible everywhere                |
| private     | Accessible only within the class     |
| protected   | Accessible in class and subclasses   |
| readonly    | Prevent modification                 |
| get         | Read a value                         |
| set         | Update a value with validation       |
| static      | Shared across all objects            |
| extends     | Inherit another class                |
| super       | Access parent constructor or methods |
| override    | Replace inherited method             |
| abstract    | Create an abstract class             |
| implements  | Implement an interface               |

---

# ⚖️ Comparison Tables

## Property vs Method

| Property      | Method           |
| ------------- | ---------------- |
| Stores data   | Performs action  |
| Variable      | Function         |
| Example: Name | Example: Study() |

---

## Class vs Object

| Class          | Object               |
| -------------- | -------------------- |
| Blueprint      | Actual instance      |
| Template       | Real entity          |
| No actual data | Contains actual data |

---

## public vs private vs protected

| Feature       | public | private | protected |
| ------------- | ------ | ------- | --------- |
| Same Class    | ✅     | ✅      | ✅        |
| Outside Class | ✅     | ❌      | ❌        |
| Child Class   | ✅     | ❌      | ✅        |

---

## readonly vs const

| const                | readonly                      |
| -------------------- | ----------------------------- |
| Variables            | Class Properties              |
| Prevent reassignment | Prevent property modification |

---

## Interface vs Abstract Class

| Interface                              | Abstract Class                   |
| -------------------------------------- | -------------------------------- |
| Defines a contract                     | Defines a partial implementation |
| No constructor                         | Can have constructor             |
| No object creation                     | No object creation               |
| Multiple interfaces can be implemented | Only one class can be extended   |

---

# 📌 Best Practices

- Keep related data and behavior inside the same class.
- Prefer `private` for internal implementation details.
- Use `readonly` for immutable properties.
- Validate input using setters.
- Use `static` only for data shared across all instances.
- Favor composition and interfaces where appropriate.
- Keep classes focused on a single responsibility.

---

# ⚠️ Common Beginner Mistakes

### Forgetting `new`

❌

```typescript
const student = Student();
```

✅

```typescript
const student = new Student();
```

---

### Forgetting `this`

❌

```typescript
name = name;
```

✅

```typescript
this.name = name;
```

---

### Accessing private members outside the class

```typescript
student.balance;
```

❌ Not Allowed

---

### Using static members through objects

❌

```typescript
student.count;
```

✅

```typescript
Student.count;
```

---

### Modifying readonly properties

```typescript
employee.employeeId = 200;
```

❌ Not Allowed

---

# 🎯 Final Takeaway

Classes and Objects are the foundation of Object-Oriented Programming in TypeScript.

By understanding these concepts, you'll be able to:

- Write cleaner and more modular code.
- Build reusable components.
- Reduce code duplication.
- Model real-world entities effectively.
- Create scalable applications suitable for production..
