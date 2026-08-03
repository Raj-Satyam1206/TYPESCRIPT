/*

What is an Abstract Class?

An abstract class is a special class that:

- Can contain properties.
- Can contain constructors.
- Can contain methods.
- Cannot be instantiated (cannot create objects).



Abstract Methods

abstract class Employee {

    abstract work(): void;

}

There is

    - no { }
    - no implementation
    - Only declaration.

It means
Every child class must provide its own implementation.
*/

abstract class Employee {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  login() {
    console.log("Employee Logged In");
  }

  abstract work(): void;
}

class Developer extends Employee {
  work() {
    console.log("Coding");
  }
}

const dev = new Developer("Satyam");
dev.login();
dev.work();

class Tester extends Employee {
  work() {
    console.log("Testing Software");
  }
}

const test = new Tester("Satyam");
test.login();
test.work();

/*
What if We Forget?
class Developer extends Employee {

}

Error : Non-abstract class does not implement abstract member 'work'

TypeScript forces us.

*/
