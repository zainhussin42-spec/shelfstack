// ===== Types & Interfaces =====

type BookId = string;

interface Book {
  readonly id: BookId;
  title: string;
  isbn: string;
  author: string;
}

interface Loan {
  id: string;
  bookId: BookId;
  memberId: string;
}

// ===== Functions =====

export function addBook(list: Book[], book: Book): Book[] {
  return [...list, book]; // new array
}

export function findByIsbn(list: Book[], isbn: string): Book | undefined {
  return list.find(b => b.isbn === isbn);
}

// ===== Simple Test =====

const books: Book[] = [];

const updated = addBook(books, {
  id: "b1",
  title: "Clean Code",
  isbn: "978-0132350884",
  author: "Martin"
});

const found = findByIsbn(updated, "978-0132350884");

console.log(found);