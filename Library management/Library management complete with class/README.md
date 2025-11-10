# Sirous Library Management System

A comprehensive library management system built with JavaScript, featuring modular architecture and JSON-based data storage.

## 📁 Project Structure

```
Library management complete with class/
│
├── Library with class.js    # Main application file
├── utils.js                 # Classes and utility functions
├── libraryData.json         # Initial data (books and members)
└── README.md               # This file
```

## 📋 File Descriptions

### `Library with class.js` (Main File)
- Entry point of the application
- Loads data from JSON file
- Initializes the library system
- Runs comprehensive tests to demonstrate functionality

### `utils.js` (Utilities & Classes)
Contains all core classes and functions:

**Classes:**
- `Book` - Represents a library book with location tracking
- `Member` - Represents a library member with borrowing history
- `LoanTransaction` - Tracks book loans and returns
- `LibraryManagementSystem` - Main system managing all operations

**Constants:**
- `BOOK_STATUS` - Book status enumerations
- `MEMBER_STATUS` - Member status enumerations
- `TRANSACTION_STATUS` - Transaction status enumerations
- `MEMBERSHIP_TYPES` - Membership configurations
- Loan periods and fine rates

### `libraryData.json` (Data File)
- Contains initial books (10 classic titles)
- Contains initial members (5 test members)
- Easy to modify and extend

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your system

### Installation & Running

1. Navigate to the project directory:
```bash
cd "c:\Users\arjma\Desktop\Intelligent programing\Tadayon\Library management\Library management complete with class"
```

2. Run the application:
```bash
node "Library with class.js"
```

## 📚 Features

### Book Management
- ✅ Add new books with location tracking
- ✅ Search books by name, author, ISBN, or ID
- ✅ Get detailed book information
- ✅ Track book status (Available, Lent Out, Reserved)

### Member Management
- ✅ Register new members
- ✅ Three membership types: Standard, Premium, Student
- ✅ Different borrowing limits per membership
- ✅ Search members by name, email, phone, or ID
- ✅ Track borrowing history

### Loan Operations
- ✅ Loan books to members with due dates
- ✅ Return books with automatic fine calculation
- ✅ Reserve books that are currently lent out
- ✅ Prevent borrowing if member has exceeded limits or fines

### Financial Management
- ✅ Automatic fine calculation for overdue books ($0.50/day)
- ✅ Payment processing for fines
- ✅ Borrowing restrictions based on outstanding fines

### Reports & Analytics
- ✅ Library statistics (books, members, transactions)
- ✅ Overdue books report
- ✅ Utilization rate tracking
- ✅ Member borrowing history

## 🎯 Membership Types

| Type     | Max Books | Features                    |
|----------|-----------|----------------------------|
| Standard | 3         | Basic borrowing privileges |
| Premium  | 10        | Extended borrowing limit   |
| Student  | 5         | Special student access     |

## 💰 Fine System

- **Daily Fine Rate:** $0.50 per day
- **Borrowing Block:** Members with fines over $10 cannot borrow
- **Automatic Calculation:** Fines calculated on book return

## 📊 Sample Output

The application runs 14 comprehensive tests demonstrating:
1. Book search functionality
2. Member search functionality
3. Book loan process
4. Status tracking after loan
5. Multiple loans to same member
6. Loan attempt validation
7. Book return process
8. Book reservation
9. Member details retrieval
10. Library statistics
11. Overdue books report
12. Fine payment processing
13. Additional returns
14. Final statistics summary

## 🔧 Customization

### Adding New Books
Edit `libraryData.json` and add to the `books` array:
```json
{
  "bookName": "Your Book Title",
  "writer": "Publisher Name",
  "author": "Author Name",
  "publicationYear": "2024",
  "isbn": "978-XXXXXXXXXX",
  "shelfName": "Section-X",
  "shelfLevel": 1,
  "shelfColumn": 1
}
```

### Adding New Members
Edit `libraryData.json` and add to the `members` array:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com",
  "phone": "555-0000",
  "membershipType": "Premium"
}
```

### Modifying Constants
Edit values in `utils.js`:
- `DEFAULT_LOAN_PERIOD` - Default loan duration (days)
- `FINE_PER_DAY` - Daily fine rate
- `MAX_FINE_FOR_BORROWING` - Maximum fine before borrowing block

## 🏗️ Architecture Highlights

### Object-Oriented Design
- Encapsulation of related data and methods
- Clear separation of concerns
- Reusable class structure

### Modular Structure
- Easy to maintain and extend
- Clear dependencies
- Testable components

### Data-Driven
- JSON-based configuration
- Easy to modify initial data
- Scalable data structure

## 📝 Example Usage

```javascript
const { LibraryManagementSystem } = require('./utils.js');

// Create library instance
const library = new LibraryManagementSystem();

// Load data
library.loadFromData(jsonData);

// Search for books
const results = library.searchBooks("Tolkien");

// Loan a book
const loan = library.loanBook("BK0001", "MEM0001", 15);

// Return a book
const returned = library.returnBook("BK0001");

// Get statistics
const stats = library.getLibraryStats();
```

## 👨‍💻 Author

Created as part of the Intelligent Programming workspace.

## 📄 License

Free to use for educational purposes.

---

**Happy Library Management! 📚✨**
