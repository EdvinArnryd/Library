const bookContainer = document.querySelector(".shelves");

const myLibrary = [];

function Book(id, title, author, pages) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
}

function addBookToLibrary(title, author, pages) {
  let newBook = new Book(crypto.randomUUID(), title, author, pages);
  myLibrary.push(newBook);
}

function createBookElement(title, author, pages) {
  let card = document.createElement("div");
  let textTitle = document.createElement("p");
  let textAuthor = document.createElement("p");
  let textPages = document.createElement("p");

  card.className = "card";

  textTitle.textContent = title;
  textAuthor.textContent = author;
  textPages.textContent = pages;

  card.appendChild(textTitle);
  card.appendChild(textAuthor);
  card.appendChild(textPages);

  card.className = "book";

  bookContainer.appendChild(card);
}

function spawnAllBooks() {
  myLibrary.forEach((book) => {
    createBookElement(book.title, book.author, book.pages);
  }); 
}

// Test data
let lotro = new Book(crypto.randomUUID(), "Lord of the Rings", "JRR Tolkien", 588);
let bamse = new Book(crypto.randomUUID(), "Bamse", "Svensk Författare", 78);

myLibrary.push(lotro);
myLibrary.push(bamse);


for(let i = 0; i < 7; i++)
{
  addBookToLibrary("Bamse", "Kungen", "198");
}

spawnAllBooks();