// 8. Create a Product class with name, price. Create an array of products and filter products with
// price > 100.

export class Product {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

// Test
const products: Product[] = [
  new Product("Pen", 10),
  new Product("Notebook", 120),
  new Product("Backpack", 250),
  new Product("Sticker", 5),
];

const filtered = products.filter(p => p.price > 100);
console.log("Products with price > 100:", filtered);
