// 7. Write a class User with private property name and getter/setter.

export class User {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  set name(newName: string) {
    if (newName.trim().length < 3) {
      console.log("Name too short!");
      return;
    }
    this._name = newName;
  }
}

// Test
const u = new User("Minh");
console.log(u.name);
console.log("Neu nhap An thi qua ngan");
u.name = "An";     // quá ngắn -> sẽ cảnh báo
u.name = "Annie";  // hợp lệ
console.log(u.name);
