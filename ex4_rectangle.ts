// 4. Create a class Rectangle with width and height. Write a method to calculate area and perimeter.

export class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}

// Test
const r = new Rectangle(5, 10);
console.log("Width:5 ; Height:10");
console.log("Area:", r.area());
console.log("Perimeter:", r.perimeter());
