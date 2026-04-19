// ===== Types & Interfaces =====
// ===== Functions =====
 function addBook(list, book) {
    return [...list, book]; // new array
}
function findByIsbn(list, isbn) {
    return list.find(b => b.isbn === isbn);
}
// ===== Simple Test =====
const books = [];
const updated = addBook(books, {
    id: "b1",
    title: "Clean Code",
    isbn: "978-0132350884",
    author: "Martin"
});
const found = findByIsbn(updated, "978-0132350884");
console.log(found);
