// ===== Base Class =====
class LibraryItem {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.isAvailable = true;
  }

  describe() {
    return `Item: ${this.title}`;
  }

  borrow() {
    this.isAvailable = false;
  }

  returnItem() {
    this.isAvailable = true;
  }
}

// ===== Book (Inheritance + Override) =====
class Book extends LibraryItem {
  constructor({ id, title, isbn, author }) {
    super(id, title);
    this.isbn = isbn;
    this.author = author;
  }

  describe() {
    return `Book: ${this.title} by ${this.author} (ISBN: ${this.isbn})`;
  }
}

// ===== Member (Private Field) =====
class Member {
  #balance = 0;

  constructor(id) {
    this.id = id;
  }

  deposit(n) {
    this.#balance += n;
  }

  getBalance() {
    return this.#balance;
  }
}

// ===== Catalog =====
class LibraryCatalog {
  constructor() {
    this.items = [];
  }

  static makeId(prefix) {
    return prefix + Math.floor(Math.random() * 1000);
  }

  addItem(book) {
    this.items.push(book);
  }

  registerLoan({ memberId, itemId }) {
    // destructuring
    const item = this.items.find((i) => i.id === itemId);
    if (item && item.isAvailable) {
      item.borrow();
      console.log(`Loan: ${memberId} borrowed ${item.title}`);
    }
  }

  snapshotStats() {
    const total = this.items.length;
    const available = this.items.filter((i) => i.isAvailable).length;
    return { total, available };
  }
}

// ===== Array Destructuring =====
const [id1, id2] = ["b1", "b2"];

// ===== Demo =====
const catalog = new LibraryCatalog();

catalog.addItem(
  new Book({
    id: id1,
    title: "Clean Code",
    isbn: "978-0132350884",
    author: "Martin",
  }),
);

catalog.addItem(
  new Book({
    id: id2,
    title: "JS Basics",
    isbn: "123-456",
    author: "Ali",
  }),
);

catalog.registerLoan({ memberId: "m1", itemId: "b1" });

console.log(catalog.items[0].describe());

// Object destructuring
const { total, available } = catalog.snapshotStats();
console.log("Total:", total, "Available:", available);
