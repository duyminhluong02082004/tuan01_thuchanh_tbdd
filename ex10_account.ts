// 10. Create a class Account with public, private and readonly fields.

export class Account {
  public id: number;         // ai cũng truy cập
  private password: string;  // chỉ trong class
  readonly createdAt: Date;  // gán 1 lần, không đổi

  constructor(id: number, password: string) {
    this.id = id;
    this.password = password;
    this.createdAt = new Date();
  }

  checkPassword(pw: string): boolean {
    return pw === this.password;
  }
}

// Test
const a = new Account(1, "secret123");
console.log(a.id);          // OK
console.log(a.createdAt);   // OK
console.log("Check password");
console.log(a.checkPassword("abc"));       // false
console.log(a.checkPassword("secret123")); // true
// a.createdAt = new Date(); // ❌ lỗi: readonly
