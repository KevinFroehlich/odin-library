const myLibrary = []
function Book(title, author, pages, read) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID()
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read
  this.info = function() {
    console.log(this.title, this.author, this.pages, this.read)
  }
}

Book.prototype.changeRead = function() {
    this.read = !this.read
}

function addBookToLibrary(title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read))
}

function removeBook(id) {
    const index = myLibrary.findIndex((book) => book.id === id);

    if (index !== -1) {
        myLibrary.splice(index, 1);
    }
}

function displayLibrary(library) {
    const container = document.querySelector("#container")
    container.innerHTML = ""
    library.forEach((book) => {
        const div = document.createElement("div")
        div.dataset.id = book.id
        div.textContent = `Title: ${book.title}, Author: ${book.author}, Pages: ${book.pages}, Read: ${book.read}`
        const changeReadBtn = document.createElement("button")
        changeReadBtn.textContent = "Change Read Status"
        changeReadBtn.addEventListener("click", () => {
            book.changeRead()
            displayLibrary(myLibrary)

        })
        const delBtn = document.createElement("button")
        delBtn.textContent = "Delete Book"
        delBtn.addEventListener("click", () => {
            removeBook(book.id)
            const bdiv = document.querySelector(`[data-id="${book.id}"]`)
            div.remove()
        })
        div.append(delBtn, changeReadBtn)
        container.append(div)
    })
    const button = document.createElement("button")
        button.textContent = "Add new Book"

        button.addEventListener("click", function(e) {
            container.innerHTML = 
            `<form id="form" >
            <label for="title">Title:</label>
            <input type="text" id="title" name="title">
            </br>

            <label for="author">Author:</label>
            <input type="text" id="author" name="author">
             </br>
            <label for="pages">Pages:</label>
            <input type="number" id="pages" name="pages">
             </br>
            <label for="read">Read:</label>
            <select id="read" name="read">
                <option value="true">True</option>
                <option value="false">False</option>
            </select>
            <button type="submit">Submit</button>
            </form>`;
            const form = document.querySelector("#form")
            form.addEventListener("submit", (e) => {
                e.preventDefault()
                title = document.querySelector("#title").value
                author = document.querySelector("#author").value
                pages = document.querySelector("#pages").value
                read = document.querySelector("#read").value === "true"
                addBookToLibrary(title, author, pages, read)
                displayLibrary(myLibrary)

            })
            })
            container.append(button)
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 285, true)
displayLibrary(myLibrary)
console.log(myLibrary)