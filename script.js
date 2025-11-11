// @ts-check


let book1 = new Book("Test 1", "Hello", 379, true);
let book2 = new Book("Test 2", "Hello", 379, true);

let myLibrary = [book1, book2];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }

  this.id = crypto.randomUUID()
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.readStatus = function() {
    return this.read ? 'Completed' : 'Not yet read';
};

Book.prototype.toggleRead = function() {
    this.read === true ? this.read = false : this.read = true;
};

function addBookToLibrary(title, author, pages, read) {
    let book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function getBookFromLibrary(id) {
    return myLibrary.find(book => book.id === id);
}

function removeBookFromLibrary(book) {
    myLibrary = myLibrary.filter(element => element.id !== book.id);
    console.log("Book is removed");
    console.log(myLibrary);
    removeBookCard(book.id)
}

function createCardFromBook(book) {
    const container = document.querySelector("#container");

    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    const title = document.createElement("p");
    title.classList.add("title");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.classList.add("author");
    author.textContent = 'by ' + book.author;

    const pages = document.createElement("p");
    pages.classList.add("pages");
    pages.textContent = book.pages + ' pages';

    const read = document.createElement("p");
    read.classList.add("read");
    read.textContent = book.readStatus();

    const removeButton = document.createElement("button");
    removeButton.classList.add("book-action");
    removeButton.textContent = "Remove"
    removeButton.addEventListener("click", () => {
        removeBookFromLibrary(book);
    });

    const toggleReadButton = document.createElement("button");
    toggleReadButton.classList.add("book-action");
    toggleReadButton.textContent = "Toggle"
    toggleReadButton.addEventListener("click", () => {
        book.toggleRead();
        updateReadStatusOnCard(book.id);
    });

    card.append(title, author, pages, read, removeButton, toggleReadButton);
    container.appendChild(card);
}

function removeBookCard(id) {
    const card = document.querySelector(`[data-id="${id}"]`);
    card.remove();
}

function updateReadStatusOnCard(id) {
    const card = document.querySelector(`[data-id="${id}"]`);
    const readDomElem = card.querySelector(".read");

    const book = getBookFromLibrary(id);
    readDomElem.textContent = book.readStatus();
}

// Write a function that loops through the array and displays each book on the page. 
// You can display them in some sort of table, or each on their own “card”. 
// It might help for now to manually add a few books to your array so you can see the display.

function displayLibrary() {
    myLibrary.forEach((book) => {
        createCardFromBook(book);
    });
}

displayLibrary();

// Adding book modal
const modal = document.querySelector("dialog");
const addBookButton = document.querySelector("button.add-book");
const closeButton = document.querySelector("dialog button.close");
const addButton = document.querySelector("dialog > form > button");

addBookButton.addEventListener("click", () => {
    modal.showModal();
});

closeButton.addEventListener("click", () => {
    modal.close();
});

addButton.addEventListener("click", (event) => {
    event.preventDefault();
    addBookFromUserInput();
});

function addBookFromUserInput() {
    const title = document.querySelector('input[name="title"]').value;
    const author = document.querySelector('input[name="author"]').value;
    const pages = document.querySelector('input[name="pages"]').value;
    const read = document.querySelector('input[name="read"]').checked;
    
    addBookToLibrary(title, author, pages, read);
    createCardFromBook(myLibrary.at(-1));
}
