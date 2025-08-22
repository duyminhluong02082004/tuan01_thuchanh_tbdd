// 6. Create a class Book with attributes title, author, year.

export class Book {
  title: string;
  author: string;
  year: number;

  constructor(title: string, author: string, year: number) {
    this.title = title;
    this.author = author;
    this.year = year;
  }
}

// Test
const b = new Book("Toi tai gioi, ban cung the", "Adom Khoo", 1998);
console.log(b);
