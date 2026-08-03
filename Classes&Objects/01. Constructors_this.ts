class Student {
  name: string;
  age1: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age1 = age;
  }
  // this refers to the current object
  // When we are using a parameter or calling a function inside a method , and that parameter or that function is not a part of that method , then we use "this" to access that paramter / function.

  introduce() {
    console.log(`Hi, I am ${this.name}`);
  }

  study() {
    console.log(`${this.name} is studying.`);
  }
}

const student1 = new Student("Satyam", 24);
const student2 = new Student("Rahul", 22);

student1.introduce();
student1.study();

student2.introduce();
student2.study();

/*

class Student {
  public name: string;
  public age1: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age1 = age;
  }
}

This can also be written as :

class Student {
    constructor(public name: string , public age:number){}
}

*/
