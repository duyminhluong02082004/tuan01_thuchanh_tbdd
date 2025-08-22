// 5. Create a class BankAccount with balance. Add methods deposit() and withdraw().

export class BankAccount {
  private _balance: number;

  constructor(balance: number) {
    this._balance = balance;
  }

  get balance(): number {
    return this._balance;
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("Deposit must be > 0");
      return;
    }
    this._balance += amount;
    console.log(`Deposited ${amount}. Balance: ${this._balance}`);
  }

  withdraw(amount: number): void {
    if (amount <= 0) {
      console.log("Withdraw must be > 0");
      return;
    }
    if (amount > this._balance) {
      console.log("Insufficient funds");
      return;
    }
    this._balance -= amount;
    console.log(`Withdrew ${amount}. Balance: ${this._balance}`);
  }
}

// Test
const acc = new BankAccount(100);
console.log("Money: 100");
acc.deposit(50);
acc.withdraw(120);
acc.withdraw(80);
console.log("Final balance:", acc.balance);
