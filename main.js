const myLibrary = [
  {
    title: "Book1",
    author: "author1",
    id: 23
  }, 
  {
    title: "Book2",
    author: "author2",
    id: 24
  }, 
  {
    title: "Book3",
    author: "author3",
    id: 25
  }, 
  {
    title: "Book2",
    author: "author2",
    id: 24
  }, 
  {
    title: "Book3",
    author: "author3",
    id: 25
  }, 
  {
    title: "Book3",
    author: "author3",
    id: 25
  }, 
  {
    title: "Book2",
    author: "author2",
    id: 24
  }
];

function Book(title, author) {
  this.title = title;
  this.author = author;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author) {
  let newBook = new Book(title, author);
  myLibrary.push(newBook);
}

const libraryContainer = document.querySelector(".library");

function displayLibrary() {
  libraryContainer.innerHTML = "";

  myLibrary.forEach(book => {
    const bookElement = document.createElement("div");
    bookElement.classList.add("book-card");

    bookElement.innerHTML = `
      <h2>${book.title}</h2>
      <p>${book.author}</p>
    `;

    libraryContainer.appendChild(bookElement);
  });
}

displayLibrary();







