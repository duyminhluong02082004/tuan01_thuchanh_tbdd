// 3. Create a class Car with properties brand, model, year. Write a method to show car info.

export class Car {
  brand: string;
  model: string;
  year: number;

  constructor(brand: string, model: string, year: number) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }

  showInfo(): void {
    console.log(`${this.brand} ${this.model} (${this.year})`);
  }
}

// Test
const car = new Car("Toyota", "Corolla", 2023);
car.showInfo();
