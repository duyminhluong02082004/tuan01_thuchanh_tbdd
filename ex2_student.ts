// 2. Write a class Student extending Person with an additional attribute grade. Add a method to
// display all info.

import { Person } from "./ex1_person";

export class Student extends Person {
  grade: number;

  constructor(name: string, age: number, grade: number) {
    super(name, age); // gọi constructor lớp cha
    this.grade = grade;
  }

  displayAllInfo(): void {
    console.log(`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`);
  }
}

// Test
const s = new Student("Luong Minh Duy", 21, 4);
s.displayAllInfo();
