# API Reference - Sirous Library Management System

## Classes

### Book
Represents a book in the library system.

**Constructor:**
```javascript
new Book(bookName, writer, author, publicationYear, isbn, shelfName, shelfLevel, shelfColumn)
```

**Methods:**
- `getFullLocation()` - Returns formatted location string
- `isAvailable()` - Returns true if book is available
- `isLentOut()` - Returns true if book is lent out
- `markAsLentOut(memberId, borrowDate, dueDate)` - Marks book as lent
- `markAsAvailable()` - Marks book as available
- `reserve(memberId)` - Reserves book for a member
- `clearReservation()` - Clears book reservation

---

### Member
Represents a library member.

**Constructor:**
```javascript
new Member(firstName, lastName, email, phone, membershipType = "Standard")
```

**Methods:**
- `getMaxBooksAllowed()` - Returns max books based on membership type
- `canBorrow()` - Returns true if member can borrow books
- `addBorrowedBook(bookId, bookName, borrowDate, dueDate)` - Adds to borrowed books
- `removeBorrowedBook(bookId)` - Removes from borrowed books
- `addFine(amount)` - Adds fine to member account
- `payFine(amount)` - Pays fine, returns remaining balance

---

### LoanTransaction
Represents a book loan transaction.

**Constructor:**
```javascript
new LoanTransaction(bookId, memberId, loanPeriod)
```

**Methods:**
- `calculateDueDate(loanPeriod)` - Calculates due date
- `isOverdue()` - Returns true if transaction is overdue
- `calculateOverdueDays()` - Returns number of overdue days
- `markAsReturned(returnDate)` - Marks transaction as returned, returns fine amount

---

### LibraryManagementSystem
Main system class managing all library operations.

**Constructor:**
```javascript
new LibraryManagementSystem()
```

## API Methods

### Book Management

#### `addBook(book)`
Adds a new book to the library.

**Parameters:**
- `book` (Book) - Book object to add

**Returns:**
```javascript
{
  success: boolean,
  message: string,
  bookId?: string,
  location?: string
}
```

**Example:**
```javascript
const book = new Book("1984", "Signet", "George Orwell", "1949", 
                      "978-0451524935", "Fiction-B", 1, 2);
const result = library.addBook(book);
console.log(result.message); // "✅ Book "1984" added successfully with ID: BK0011"
```

---

#### `searchBooks(searchTerm)`
Searches for books by name, author, ISBN, or book ID.

**Parameters:**
- `searchTerm` (string) - Search query

**Returns:**
```javascript
{
  success: boolean,
  count?: number,
  books?: Array<{
    bookId: string,
    bookName: string,
    author: string,
    isbn: string,
    status: string,
    location: string,
    availableDate: string
  }>,
  message?: string
}
```

**Example:**
```javascript
const results = library.searchBooks("Tolkien");
console.log(`Found ${results.count} books`);
results.books.forEach(book => console.log(book.bookName));
```

---

#### `getBookDetails(bookId)`
Gets detailed information about a specific book.

**Parameters:**
- `bookId` (string) - Book ID (e.g., "BK0001")

**Returns:**
```javascript
{
  success: boolean,
  book?: {
    bookId: string,
    bookName: string,
    author: string,
    writer: string,
    publicationYear: string,
    isbn: string,
    status: string,
    location: string,
    borrowedBy: string,
    dueDate: string
  },
  message?: string
}
```

---

### Member Management

#### `registerMember(member)`
Registers a new library member.

**Parameters:**
- `member` (Member) - Member object to register

**Returns:**
```javascript
{
  success: boolean,
  message: string,
  memberId?: string,
  membershipType?: string
}
```

**Example:**
```javascript
const member = new Member("John", "Doe", "john@email.com", "555-1234", "Premium");
const result = library.registerMember(member);
console.log(result.memberId); // "MEM0006"
```

---

#### `searchMembers(searchTerm)`
Searches for members by name, email, phone, or member ID.

**Parameters:**
- `searchTerm` (string) - Search query

**Returns:**
```javascript
{
  success: boolean,
  count?: number,
  members?: Array<{
    memberId: string,
    fullName: string,
    email: string,
    phone: string,
    membershipType: string,
    status: string,
    borrowedBooks: number,
    fines: number
  }>,
  message?: string
}
```

---

#### `getMemberDetails(memberId)`
Gets detailed information about a specific member.

**Parameters:**
- `memberId` (string) - Member ID (e.g., "MEM0001")

**Returns:**
```javascript
{
  success: boolean,
  member?: {
    memberId: string,
    fullName: string,
    email: string,
    phone: string,
    membershipType: string,
    status: string,
    registrationDate: string,
    borrowedBooks: Array<string>,
    maxBooksAllowed: number,
    fines: number
  },
  message?: string
}
```

---

### Loan Operations

#### `loanBook(bookId, memberId, loanPeriod = 15)`
Loans a book to a member.

**Parameters:**
- `bookId` (string) - Book ID
- `memberId` (string) - Member ID
- `loanPeriod` (number) - Loan period in days (default: 15)

**Returns:**
```javascript
{
  success: boolean,
  message: string,
  transactionId?: string,
  borrowDate?: string,
  dueDate?: string,
  loanPeriod?: number
}
```

**Example:**
```javascript
const result = library.loanBook("BK0001", "MEM0001", 15);
if (result.success) {
  console.log(`Due date: ${result.dueDate}`);
}
```

---

#### `returnBook(bookId)`
Returns a borrowed book to the library.

**Parameters:**
- `bookId` (string) - Book ID

**Returns:**
```javascript
{
  success: boolean,
  message: string,
  returnDate?: string,
  wasOverdue?: boolean,
  fineAmount?: number,
  transactionId?: string
}
```

**Example:**
```javascript
const result = library.returnBook("BK0001");
if (result.wasOverdue) {
  console.log(`Fine: $${result.fineAmount.toFixed(2)}`);
}
```

---

#### `reserveBook(bookId, memberId)`
Reserves a book that is currently lent out.

**Parameters:**
- `bookId` (string) - Book ID
- `memberId` (string) - Member ID

**Returns:**
```javascript
{
  success: boolean,
  message: string,
  availableOn?: string
}
```

---

### Financial Operations

#### `payFine(memberId, amount)`
Processes a fine payment from a member.

**Parameters:**
- `memberId` (string) - Member ID
- `amount` (number) - Payment amount

**Returns:**
```javascript
{
  success: boolean,
  message: string,
  remainingFines?: number
}
```

**Example:**
```javascript
const result = library.payFine("MEM0001", 5.00);
console.log(`Remaining: $${result.remainingFines.toFixed(2)}`);
```

---

### Reports & Analytics

#### `getOverdueBooks()`
Gets all books that are currently overdue.

**Returns:**
```javascript
{
  success: boolean,
  count: number,
  overdueBooks: Array<{
    bookId: string,
    bookName: string,
    borrower: string,
    borrowerId: string,
    dueDate: string,
    daysOverdue: number,
    fineAmount: number
  }>
}
```

---

#### `getLibraryStats()`
Gets comprehensive library statistics.

**Returns:**
```javascript
{
  libraryName: string,
  books: {
    total: number,
    available: number,
    lentOut: number,
    utilizationRate: string
  },
  members: {
    total: number,
    active: number,
    suspended: number
  },
  transactions: {
    total: number,
    active: number,
    overdue: number
  }
}
```

**Example:**
```javascript
const stats = library.getLibraryStats();
console.log(`Total Books: ${stats.books.total}`);
console.log(`Utilization: ${stats.books.utilizationRate}`);
```

---

#### `loadFromData(data)`
Loads initial data from JSON object.

**Parameters:**
- `data` (object) - Data object with `books` and `members` arrays

**Example:**
```javascript
const data = {
  books: [...],
  members: [...]
};
library.loadFromData(data);
```

---

## Constants

### BOOK_STATUS
```javascript
{
  AVAILABLE: "Available",
  LENT_OUT: "Lent Out",
  RESERVED: "Reserved",
  UNDER_MAINTENANCE: "Under Maintenance"
}
```

### MEMBER_STATUS
```javascript
{
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  EXPIRED: "Expired"
}
```

### TRANSACTION_STATUS
```javascript
{
  ACTIVE: "Active",
  RETURNED: "Returned",
  OVERDUE: "Overdue"
}
```

### MEMBERSHIP_TYPES
```javascript
{
  STANDARD: { name: "Standard", maxBooks: 3 },
  PREMIUM: { name: "Premium", maxBooks: 10 },
  STUDENT: { name: "Student", maxBooks: 5 }
}
```

### Configuration Constants
- `DEFAULT_LOAN_PERIOD = 15` - Default loan period in days
- `FINE_PER_DAY = 0.5` - Fine rate per day overdue
- `MAX_FINE_FOR_BORROWING = 10` - Maximum fine before borrowing is blocked

---

## Error Handling

All methods return an object with a `success` property. Always check this before accessing other properties:

```javascript
const result = library.loanBook("BK0001", "MEM0001");
if (result.success) {
  // Success - use result data
  console.log(result.message);
} else {
  // Error - display error message
  console.error(result.message);
}
```

---

## Complete Example

```javascript
import { LibraryManagementSystem, Book, Member } from './utils.js';

// Create library
const library = new LibraryManagementSystem();

// Add a book
const book = new Book(
  "The Great Gatsby",
  "Scribner",
  "F. Scott Fitzgerald",
  "1925",
  "978-0743273565",
  "Fiction-A",
  2,
  3
);
library.addBook(book);

// Register a member
const member = new Member(
  "Alice",
  "Johnson",
  "alice@email.com",
  "555-0101",
  "Premium"
);
library.registerMember(member);

// Loan a book
const loanResult = library.loanBook("BK0001", "MEM0001", 15);
console.log(loanResult.message);

// Return the book
const returnResult = library.returnBook("BK0001");
console.log(returnResult.message);

// Get statistics
const stats = library.getLibraryStats();
console.log(stats);
```
