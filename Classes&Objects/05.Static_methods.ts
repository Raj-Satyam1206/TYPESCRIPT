class Student1 {
  static school = "ABC Public School";
  static count = 0;

  constructor(public name: string) {
    Student1.count++;
  }

  introduce() {
    console.log(`Hi, I am ${this.name}`);
  }

  static showSchool() {
    console.log(Student1.school);
  }
}

const stu1 = new Student1("Satyam");
const stu2 = new Student1("Rahul");

stu1.introduce();
stu2.introduce();

Student1.showSchool();

console.log(Student1.count);
