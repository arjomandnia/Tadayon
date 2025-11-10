const libraryBooks = [
  {
    bookName: "The Secret History",
    bookWriter: "Donna Tartt",
    bookPublicationYear: "1992",
    bookIsbnNumber: "978-0679733371",
    bookLibraryInternalNumber: "LIB001",
    bookShelfName: "Modern-Lit",
    bookStatus: "Available",
    bookBorrowersName: "",
    bookBorrowDate: "", // String date format YYYY-MM-DD
    bookReturnDate: ""  // String date format YYYY-MM-DD
  },
  {
    bookName: "Sapiens: A Brief History of Humankind",
    bookWriter: "Yuval Noah Harari",
    bookPublicationYear: "2014",
    bookIsbnNumber: "978-0062316097",
    bookLibraryInternalNumber: "LIB002",
    bookShelfName: "Non-Fiction-H",
    bookStatus: "lent out",
    bookBorrowersName: "Alice Smith",
    bookBorrowDate: "2025-09-20", // String date format
    bookReturnDate: "2025-10-20" // String date format
  },
  {
    bookName: "To Kill a Mockingbird",
    bookWriter: "Harper Lee",
    bookPublicationYear: "1960",
    bookIsbnNumber: "978-0061120084",
    bookLibraryInternalNumber: "LIB003",
    bookShelfName: "Classic-Lit",
    bookStatus: "Available",
    bookBorrowersName: "",
    bookBorrowDate: "",
    bookReturnDate: ""
  },
  {
    bookName: "The Lord of the Rings: The Fellowship of the Ring",
    bookWriter: "J.R.R. Tolkien",
    bookPublicationYear: "1954",
    bookIsbnNumber: "978-0618260214",
    bookLibraryInternalNumber: "LIB004",
    bookShelfName: "Fantasy-T",
    bookStatus: "Available",
    bookBorrowersName: "",
    bookBorrowDate: "",
    bookReturnDate: ""
  },
  {
    bookName: "Educated: A Memoir",
    bookWriter: "Tara Westover",
    bookPublicationYear: "2018",
    bookIsbnNumber: "978-0399590504",
    bookLibraryInternalNumber: "LIB005",
    bookShelfName: "Biography-W",
    bookStatus: "Available",
    bookBorrowersName: "",
    bookBorrowDate: "",
    bookReturnDate: ""
  }
];

// Define a standard loan period: 15 days
const borrowPeriod = 15;

//Function to Calculate Return Date
function calculateReturnDate(borrowDate, borrowPeriod) {
    const borrow = new Date(borrowDate);
    const returnDate = new Date(borrowDate);
    returnDate.setDate(borrow.getDate() + borrowPeriod);
    return returnDate.toISOString().split('T')[0]; // Return formatted string
}
// console.log(calculateReturnDate("2025-10-01", borrowPeriod)); // Example usage

// Add Book Function
function addBook(bookName, bookWriter, bookPublicationYear, bookIsbnNumber, bookShelfName) {
  const bookLibraryInternalNumber = "LIB" + String(libraryBooks.length + 1).padStart(3, '0');
  
  const newBook = {
    bookName: bookName,
    bookWriter: bookWriter,
    bookPublicationYear: bookPublicationYear,
    bookIsbnNumber: bookIsbnNumber,
    bookLibraryInternalNumber: bookLibraryInternalNumber,
    bookShelfName: bookShelfName,
    bookStatus: "Available",
    bookBorrowersName: "",
    bookBorrowDate: "",
    bookReturnDate: ""
  };
  
  libraryBooks.push(newBook);
  return `Book "${newBook.bookName}" added with ID: ${newBook.bookLibraryInternalNumber}.`;
}

// Search Book index Function
function searchBook(bookName, bookWriter, bookIsbnNumber) {
  const foundBookIndex = libraryBooks.findIndex(book => 
    book.bookName.toLowerCase().includes(bookName.toLowerCase()) &&
    book.bookWriter.toLowerCase().includes(bookWriter.toLowerCase()) &&
    book.bookIsbnNumber.toLowerCase().includes(bookIsbnNumber.toLowerCase())
  );

  return foundBookIndex;
}

// Borrow Book Function
function borrowedBook(bookName, bookWriter, bookIsbnNumber, borrowerName) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);

  if (bookIndex === -1) {
    return `Error: Book not found with the provided details. Check the book name, writer, and ISBN number.`;
  }

  const book = libraryBooks[bookIndex];

  if (book.bookStatus === "lent out") {
    return `Error: Book is already lent out by ${book.bookBorrowersName}. Expected return: ${book.bookReturnDate}.`;
  }

  // Set the borrowing details
  book.bookStatus = "lent out";
  book.bookBorrowersName = borrowerName;
  book.bookBorrowDate = new Date().toISOString().split('T')[0]; // Store as string
  book.bookReturnDate = calculateReturnDate(book.bookBorrowDate, borrowPeriod); // Store as string

  return `Success: "${book.bookName}" lent out by ${borrowerName}. Return on: ${book.bookReturnDate}.`;
}

// Return Book Function
function returnBook(bookName, bookWriter, bookIsbnNumber) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);
  const book = libraryBooks[bookIndex];
  book.bookStatus = "Available";
  book.bookBorrowersName = "";
  book.bookBorrowDate = "";
  book.bookReturnDate = "";
  return `Success: "${book.bookName}" returned and is now available.`;
 }

// --- Example Usage ---
// Borrow a book
console.log(borrowedBook("The Secret History", "Donna Tartt", "978-0679733371", "John Doe"));
// Return a book
console.log(returnBook("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "978-0062316097"));
// Add a new book
console.log(addBook("1984", "George Orwell", "1949", "978-0451524935", "Dystopian-O"));
console.log(searchBook("1984", "George Orwell", "978-0451524935"));
