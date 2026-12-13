const bookContainer = document.querySelector(".shelves");

let myLibrary = [];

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

function renderAllBooks() {
  myLibrary.forEach((book) => {
    createBookElement(book.id, book.title, book.author, book.pages);
  }); 
}

function removeBook(id){
  let filtered = myLibrary.filter(book => book.id !== id)
  myLibrary = filtered;

  const cardToRemove = document.querySelector(`[data-id="${id}"]`);
  cardToRemove.remove();

  console.log(myLibrary);
}

function createBookElement(id, title, author, pages) {
  let card = document.createElement("div");
  let textTitle = document.createElement("p");
  let textAuthor = document.createElement("p");
  let textPages = document.createElement("p");
  let removeButton = document.createElement("button");

  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", () => {
    removeBook(id);
  });

  card.className = "card";

  textTitle.textContent = title;
  textAuthor.textContent = author;
  textPages.textContent = pages;

  card.appendChild(textTitle);
  card.appendChild(textAuthor);
  card.appendChild(textPages);
  card.appendChild(removeButton);

  card.className = "book";
  card.setAttribute("data-id", id)

  bookContainer.appendChild(card);
}


// Test data
let lotro = new Book(crypto.randomUUID(), "Lord of the Rings", "JRR Tolkien", 588);
let bamse = new Book(crypto.randomUUID(), "Bamse", "Svensk Författare", 78);
let snövit = new Book(crypto.randomUUID(), "Snövit", "Disney", 112);

myLibrary.push(snövit);
myLibrary.push(lotro);
myLibrary.push(bamse);


for(let i = 0; i < 3; i++)
{
  addBookToLibrary("Djungelboken", "Kungen", "198");
}

renderAllBooks();