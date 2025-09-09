// Sample JSON data
const bookData = [
  { title: "To Kill a Mockingbird" },
  { title: "1984" },
  { title: "The Great Gatsby" },
  { title: "Pride and Prejudice" },
  { title: "The Hobbit" }
];

// DOM references
const loadBtn = document.getElementById("loadBooks");
const bookList = document.getElementById("bookList");

// Callback function to render books
function displayBooks(books) {
  // Clear existing list
  bookList.innerHTML = '';

  // Loop through and add book titles
  books.forEach(book => {
    const li = document.createElement("li");
    li.textContent = book.title;
    bookList.appendChild(li);
  });
}

// Attach click event to load button
loadBtn.addEventListener("click", () => {
  displayBooks(bookData);
});
