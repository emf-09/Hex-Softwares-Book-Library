let books = JSON.parse(localStorage.getItem("books")) || [];
let editIndex = -1;

displayBooks();

// Add or Update Book
function addBook(){

let title = document.getElementById("title").value;
let author = document.getElementById("author").value;
let category = document.getElementById("category").value;

if(title === "" || author === "" || category === ""){
alert("Fill all fields");
return;
}

let book = {title, author, category};

if(editIndex === -1){
books.push(book);
}else{
books[editIndex] = book;
editIndex = -1;
}

localStorage.setItem("books", JSON.stringify(books));

displayBooks();

document.getElementById("title").value = "";
document.getElementById("author").value = "";
document.getElementById("category").value = "";
}

// Display Books
function displayBooks(list = books){

let output = document.getElementById("bookList");
output.innerHTML = "";

list.forEach((book, index) => {

output.innerHTML += `
<div class="book">
<h3>${book.title}</h3>
<p>${book.author}</p>
<p>${book.category}</p>

<button onclick="editBook(${index})">Edit</button>
<button onclick="deleteBook(${index})">Delete</button>

</div>
`;

});
}

// Delete Book
function deleteBook(index){
books.splice(index,1);
localStorage.setItem("books", JSON.stringify(books));
displayBooks();
}

// Edit Book
function editBook(index){

let book = books[index];

document.getElementById("title").value = book.title;
document.getElementById("author").value = book.author;
document.getElementById("category").value = book.category;

editIndex = index;
}

// Search
function searchBook(){

let search = document.getElementById("search").value.toLowerCase();

let filtered = books.filter(book =>
book.title.toLowerCase().includes(search)
);

displayBooks(filtered);
}

// Filter Category
function filterCategory(cat){

if(cat === "all"){
displayBooks();
return;
}

let filtered = books.filter(book => book.category === cat);
displayBooks(filtered);
}

// Dark Mode
function toggleDarkMode(){
document.body.classList.toggle("dark");
}