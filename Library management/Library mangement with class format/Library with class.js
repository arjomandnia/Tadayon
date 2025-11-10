// ========================================
// SIROUS LIBRARY MANAGEMENT SYSTEM
// ========================================

// --- CONSTANTS ---
const BOOK_STATUS = {
  AVAILABLE: "Available",
  LENT_OUT: "Lent Out",
  RESERVED: "Reserved",
  UNDER_MAINTENANCE: "Under Maintenance"
};

const MEMBER_STATUS = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  EXPIRED: "Expired"
};

const TRANSACTION_STATUS = {
  ACTIVE: "Active",
  RETURNED: "Returned",
  OVERDUE: "Overdue"
};

const MEMBERSHIP_TYPES = {
  STANDARD: { name: "Standard", maxBooks: 3 },
  PREMIUM: { name: "Premium", maxBooks: 10 },
  STUDENT: { name: "Student", maxBooks: 5 }
};

const DEFAULT_LOAN_PERIOD = 15; // days
const FINE_PER_DAY = 0.5; // dollars per day overdue
const MAX_FINE_FOR_BORROWING = 10; // Maximum unpaid fine before borrowing is blocked

// --- CLASSES ---

// Book Class
class Book {
  constructor(bookName, writer, author, publicationYear, isbn, shelfName, shelfLevel, shelfColumn) {
    this.bookId = null; // Will be assigned when added to library
    this.bookName = bookName;
    this.writer = writer; // Publisher
    this.author = author;
    this.publicationYear = publicationYear;
    this.isbn = isbn;
    this.shelfName = shelfName;
    this.shelfLevel = shelfLevel;
    this.shelfColumn = shelfColumn;
    this.status = BOOK_STATUS.AVAILABLE;
    this.borrowerId = null;
    this.borrowDate = null;
    this.dueDate = null;
    this.reservedBy = null;
  }

  getFullLocation() {
    return `${this.shelfName} - Level ${this.shelfLevel}, Column ${this.shelfColumn}`;
  }

  isAvailable() {
    return this.status === BOOK_STATUS.AVAILABLE;
  }

  isLentOut() {
    return this.status === BOOK_STATUS.LENT_OUT;
  }

  markAsLentOut(memberId, borrowDate, dueDate) {
    this.status = BOOK_STATUS.LENT_OUT;
    this.borrowerId = memberId;
    this.borrowDate = borrowDate;
    this.dueDate = dueDate;
  }

  markAsAvailable() {
    this.status = BOOK_STATUS.AVAILABLE;
    this.borrowerId = null;
    this.borrowDate = null;
    this.dueDate = null;
  }

  reserve(memberId) {
    this.reservedBy = memberId;
  }

  clearReservation() {
    this.reservedBy = null;
  }
}

// Member Class
class Member {
  constructor(firstName, lastName, email, phone, membershipType = "Standard") {
    this.memberId = null; // Will be assigned when registered
    this.firstName = firstName;
    this.lastName = lastName;
    this.fullName = `${firstName} ${lastName}`;
    this.email = email;
    this.phone = phone;
    this.membershipType = membershipType;
    this.registrationDate = new Date().toISOString().split('T')[0];
    this.borrowedBooks = []; // Array of book IDs
    this.borrowHistory = [];
    this.status = MEMBER_STATUS.ACTIVE;
    this.fines = 0;
  }

  getMaxBooksAllowed() {
    const membershipConfig = MEMBERSHIP_TYPES[this.membershipType.toUpperCase()];
    return membershipConfig ? membershipConfig.maxBooks : MEMBERSHIP_TYPES.STANDARD.maxBooks;
  }

  canBorrow() {
    return this.status === MEMBER_STATUS.ACTIVE && 
           this.borrowedBooks.length < this.getMaxBooksAllowed() &&
           this.fines <= MAX_FINE_FOR_BORROWING;
  }

  addBorrowedBook(bookId, bookName, borrowDate, dueDate) {
    this.borrowedBooks.push(bookId);
    this.borrowHistory.push({ bookId, bookName, borrowDate, dueDate });
  }

  removeBorrowedBook(bookId) {
    this.borrowedBooks = this.borrowedBooks.filter(id => id !== bookId);
  }

  addFine(amount) {
    this.fines += amount;
  }

  payFine(amount) {
    this.fines = Math.max(0, this.fines - amount);
    return this.fines;
  }
}

// Loan Transaction Class
class LoanTransaction {
  constructor(bookId, memberId, loanPeriod) {
    this.transactionId = null;
    this.bookId = bookId;
    this.memberId = memberId;
    this.borrowDate = new Date().toISOString().split('T')[0];
    this.dueDate = this.calculateDueDate(loanPeriod);
    this.returnDate = null;
    this.status = TRANSACTION_STATUS.ACTIVE;
    this.fineAmount = 0;
  }

  calculateDueDate(loanPeriod) {
    const date = new Date();
    date.setDate(date.getDate() + loanPeriod);
    return date.toISOString().split('T')[0];
  }

  isOverdue() {
    if (this.returnDate) return false;
    return new Date() > new Date(this.dueDate);
  }

  calculateOverdueDays() {
    if (!this.isOverdue()) return 0;
    const today = new Date();
    const dueDate = new Date(this.dueDate);
    return Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
  }

  markAsReturned(returnDate) {
    this.returnDate = returnDate;
    const overdueDays = this.calculateOverdueDays();
    if (overdueDays > 0) {
      this.fineAmount = overdueDays * FINE_PER_DAY;
      this.status = TRANSACTION_STATUS.OVERDUE;
    } else {
      this.status = TRANSACTION_STATUS.RETURNED;
    }
    return this.fineAmount;
  }
}

// --- LIBRARY MANAGEMENT SYSTEM ---

class LibraryManagementSystem {
  constructor() {
    this.books = [];
    this.members = [];
    this.transactions = [];
  }

  // --- ID GENERATORS ---
  
  generateBookId() {
    return `BK${String(this.books.length + 1).padStart(4, '0')}`;
  }

  generateMemberId() {
    return `MEM${String(this.members.length + 1).padStart(4, '0')}`;
  }

  generateTransactionId() {
    return `TXN${String(this.transactions.length + 1).padStart(5, '0')}`;
  }

  // --- BOOK MANAGEMENT ---

  addBook(book) {
    if (!(book instanceof Book)) {
      return { success: false, message: "Error: Invalid book object." };
    }

    book.bookId = this.generateBookId();
    this.books.push(book);
    
    return { 
      success: true, 
      message: `✅ Book "${book.bookName}" added successfully with ID: ${book.bookId}`,
      bookId: book.bookId,
      location: book.getFullLocation()
    };
  }

  findBookById(bookId) {
    return this.books.find(b => b.bookId === bookId);
  }

  searchBooks(searchTerm) {
    const term = searchTerm.toLowerCase();
    
    const results = this.books.filter(book => 
      book.bookName.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.isbn.includes(term) ||
      book.bookId.toLowerCase().includes(term)
    );

    if (results.length === 0) {
      return { success: false, message: "No books found matching your search." };
    }

    return {
      success: true,
      count: results.length,
      books: results.map(book => ({
        bookId: book.bookId,
        bookName: book.bookName,
        author: book.author,
        isbn: book.isbn,
        status: book.status,
        location: book.getFullLocation(),
        availableDate: book.isLentOut() ? book.dueDate : "Available Now"
      }))
    };
  }

  getBookDetails(bookId) {
    const book = this.findBookById(bookId);
    
    if (!book) {
      return { success: false, message: "Book not found." };
    }

    const borrowerName = book.borrowerId 
      ? this.findMemberById(book.borrowerId)?.fullName || "Unknown"
      : "N/A";

    return {
      success: true,
      book: {
        bookId: book.bookId,
        bookName: book.bookName,
        author: book.author,
        writer: book.writer,
        publicationYear: book.publicationYear,
        isbn: book.isbn,
        status: book.status,
        location: book.getFullLocation(),
        borrowedBy: borrowerName,
        dueDate: book.dueDate || "N/A"
      }
    };
  }

  // --- MEMBER MANAGEMENT ---

  registerMember(member) {
    if (!(member instanceof Member)) {
      return { success: false, message: "Error: Invalid member object." };
    }

    if (this.members.some(m => m.email === member.email)) {
      return { success: false, message: "Error: Email already registered." };
    }

    member.memberId = this.generateMemberId();
    this.members.push(member);
    
    return { 
      success: true, 
      message: `✅ Member "${member.fullName}" registered successfully with ID: ${member.memberId}`,
      memberId: member.memberId,
      membershipType: member.membershipType
    };
  }

  findMemberById(memberId) {
    return this.members.find(m => m.memberId === memberId);
  }

  searchMembers(searchTerm) {
    const term = searchTerm.toLowerCase();
    
    const results = this.members.filter(member => 
      member.fullName.toLowerCase().includes(term) ||
      member.email.toLowerCase().includes(term) ||
      member.memberId.toLowerCase().includes(term) ||
      member.phone.includes(term)
    );

    if (results.length === 0) {
      return { success: false, message: "No members found matching your search." };
    }

    return {
      success: true,
      count: results.length,
      members: results.map(member => ({
        memberId: member.memberId,
        fullName: member.fullName,
        email: member.email,
        phone: member.phone,
        membershipType: member.membershipType,
        status: member.status,
        borrowedBooks: member.borrowedBooks.length,
        fines: member.fines
      }))
    };
  }

  getMemberDetails(memberId) {
    const member = this.findMemberById(memberId);
    
    if (!member) {
      return { success: false, message: "Member not found." };
    }

    return {
      success: true,
      member: {
        memberId: member.memberId,
        fullName: member.fullName,
        email: member.email,
        phone: member.phone,
        membershipType: member.membershipType,
        status: member.status,
        registrationDate: member.registrationDate,
        borrowedBooks: member.borrowedBooks,
        maxBooksAllowed: member.getMaxBooksAllowed(),
        fines: member.fines
      }
    };
  }

  // --- LOAN OPERATIONS ---

  loanBook(bookId, memberId, loanPeriod = DEFAULT_LOAN_PERIOD) {
    const book = this.findBookById(bookId);
    if (!book) {
      return { success: false, message: "Error: Book not found." };
    }

    if (!book.isAvailable()) {
      return { 
        success: false, 
        message: `Error: Book is currently ${book.status}. ${book.isLentOut() ? `Due back on: ${book.dueDate}` : ""}` 
      };
    }

    const member = this.findMemberById(memberId);
    if (!member) {
      return { success: false, message: "Error: Member not found." };
    }

    if (!member.canBorrow()) {
      if (member.status !== MEMBER_STATUS.ACTIVE) {
        return { success: false, message: `Error: Member account is ${member.status}.` };
      }
      if (member.borrowedBooks.length >= member.getMaxBooksAllowed()) {
        return { 
          success: false, 
          message: `Error: Member has reached borrowing limit (${member.getMaxBooksAllowed()} books for ${member.membershipType} membership).` 
        };
      }
      if (member.fines > MAX_FINE_FOR_BORROWING) {
        return { 
          success: false, 
          message: `Error: Member has outstanding fines of $${member.fines.toFixed(2)}. Please clear fines before borrowing.` 
        };
      }
    }

    const transaction = new LoanTransaction(bookId, memberId, loanPeriod);
    transaction.transactionId = this.generateTransactionId();
    this.transactions.push(transaction);

    book.markAsLentOut(memberId, transaction.borrowDate, transaction.dueDate);
    member.addBorrowedBook(bookId, book.bookName, transaction.borrowDate, transaction.dueDate);

    return {
      success: true,
      message: `✅ Book "${book.bookName}" successfully loaned to ${member.fullName}`,
      transactionId: transaction.transactionId,
      borrowDate: transaction.borrowDate,
      dueDate: transaction.dueDate,
      loanPeriod: loanPeriod
    };
  }

  returnBook(bookId) {
    const book = this.findBookById(bookId);
    if (!book) {
      return { success: false, message: "Error: Book not found." };
    }

    if (!book.isLentOut()) {
      return { success: false, message: `Error: Book is not currently on loan (Status: ${book.status}).` };
    }

    const transaction = this.transactions.find(t => 
      t.bookId === bookId && t.status === TRANSACTION_STATUS.ACTIVE
    );

    if (!transaction) {
      return { success: false, message: "Error: No active loan transaction found for this book." };
    }

    const member = this.findMemberById(transaction.memberId);
    const returnDate = new Date().toISOString().split('T')[0];
    
    const fine = transaction.markAsReturned(returnDate);
    
    if (fine > 0) {
      member.addFine(fine);
    }

    const borrowerName = member.fullName;
    book.markAsAvailable();
    member.removeBorrowedBook(bookId);

    return {
      success: true,
      message: `✅ Book "${book.bookName}" returned successfully by ${borrowerName}`,
      returnDate: returnDate,
      wasOverdue: fine > 0,
      fineAmount: fine,
      transactionId: transaction.transactionId
    };
  }

  reserveBook(bookId, memberId) {
    const book = this.findBookById(bookId);
    if (!book) {
      return { success: false, message: "Error: Book not found." };
    }

    if (book.isAvailable()) {
      return { success: false, message: "Book is available. Please proceed to loan it directly." };
    }

    if (book.reservedBy) {
      return { success: false, message: "Book is already reserved by another member." };
    }

    const member = this.findMemberById(memberId);
    if (!member) {
      return { success: false, message: "Error: Member not found." };
    }

    book.reserve(memberId);

    return {
      success: true,
      message: `✅ Book "${book.bookName}" reserved for ${member.fullName}`,
      availableOn: book.dueDate
    };
  }

  // --- FINANCIAL OPERATIONS ---

  payFine(memberId, amount) {
    const member = this.findMemberById(memberId);
    if (!member) {
      return { success: false, message: "Error: Member not found." };
    }

    if (member.fines === 0) {
      return { success: false, message: "Member has no outstanding fines." };
    }

    if (amount > member.fines) {
      return { success: false, message: `Error: Payment amount exceeds outstanding fines ($${member.fines.toFixed(2)}).` };
    }

    const remainingFines = member.payFine(amount);

    return {
      success: true,
      message: `✅ Payment of $${amount.toFixed(2)} received from ${member.fullName}`,
      remainingFines: remainingFines
    };
  }

  // --- REPORTS AND ANALYTICS ---

  getOverdueBooks() {
    const today = new Date();
    
    const overdueBooks = this.books.filter(book => {
      if (book.isLentOut() && book.dueDate) {
        return new Date(book.dueDate) < today;
      }
      return false;
    });

    return {
      success: true,
      count: overdueBooks.length,
      overdueBooks: overdueBooks.map(book => {
        const member = this.findMemberById(book.borrowerId);
        const daysOverdue = Math.ceil((today - new Date(book.dueDate)) / (1000 * 60 * 60 * 24));
        return {
          bookId: book.bookId,
          bookName: book.bookName,
          borrower: member ? member.fullName : "Unknown",
          borrowerId: book.borrowerId,
          dueDate: book.dueDate,
          daysOverdue: daysOverdue,
          fineAmount: daysOverdue * FINE_PER_DAY
        };
      })
    };
  }

  getLibraryStats() {
    const totalBooks = this.books.length;
    const availableBooks = this.books.filter(b => b.isAvailable()).length;
    const lentBooks = this.books.filter(b => b.isLentOut()).length;
    const totalMembers = this.members.length;
    const activeMembers = this.members.filter(m => m.status === MEMBER_STATUS.ACTIVE).length;
    const totalTransactions = this.transactions.length;
    const overdueCount = this.getOverdueBooks().count;

    return {
      libraryName: "Sirous Library",
      books: {
        total: totalBooks,
        available: availableBooks,
        lentOut: lentBooks,
        utilizationRate: totalBooks > 0 ? ((lentBooks / totalBooks) * 100).toFixed(2) + "%" : "0%"
      },
      members: {
        total: totalMembers,
        active: activeMembers,
        suspended: this.members.filter(m => m.status === MEMBER_STATUS.SUSPENDED).length
      },
      transactions: {
        total: totalTransactions,
        active: this.transactions.filter(t => t.status === TRANSACTION_STATUS.ACTIVE).length,
        overdue: overdueCount
      }
    };
  }

  // --- INITIALIZATION ---

  initializeWithTestData() {
    const initialBooks = [
      new Book("The Great Gatsby", "Scribner", "F. Scott Fitzgerald", "1925", "978-0743273565", "Fiction-A", 2, 3),
      new Book("To Kill a Mockingbird", "Harper Perennial", "Harper Lee", "1960", "978-0061120084", "Fiction-A", 3, 5),
      new Book("1984", "Signet Classic", "George Orwell", "1949", "978-0451524935", "Fiction-B", 1, 2),
      new Book("Pride and Prejudice", "Penguin Classics", "Jane Austen", "1813", "978-0141439518", "Fiction-C", 2, 1),
      new Book("The Catcher in the Rye", "Little, Brown", "J.D. Salinger", "1951", "978-0316769174", "Fiction-A", 1, 4),
      new Book("Sapiens", "Harper", "Yuval Noah Harari", "2014", "978-0062316097", "Non-Fiction-A", 2, 2),
      new Book("Educated", "Random House", "Tara Westover", "2018", "978-0399590504", "Biography-A", 3, 1),
      new Book("The Lord of the Rings", "Mariner Books", "J.R.R. Tolkien", "1954", "978-0618640157", "Fantasy-A", 1, 1),
      new Book("Harry Potter and the Sorcerer's Stone", "Scholastic", "J.K. Rowling", "1997", "978-0590353427", "Fantasy-B", 2, 4),
      new Book("The Hobbit", "Mariner Books", "J.R.R. Tolkien", "1937", "978-0618968633", "Fantasy-A", 1, 2)
    ];

    initialBooks.forEach(book => this.addBook(book));

    const initialMembers = [
      new Member("Alice", "Johnson", "alice.j@email.com", "555-0101", "Premium"),
      new Member("Bob", "Smith", "bob.smith@email.com", "555-0102", "Standard"),
      new Member("Charlie", "Brown", "charlie.b@email.com", "555-0103", "Student"),
      new Member("Diana", "Prince", "diana.p@email.com", "555-0104", "Standard"),
      new Member("Eve", "Martinez", "eve.m@email.com", "555-0105", "Premium")
    ];

    initialMembers.forEach(member => this.registerMember(member));

    console.log("✅ Sirous Library initialized with 10 books and 5 members.");
  }
}

// --- TESTING SECTION ---

function runTests() {
  console.log("========================================");
  console.log("   SIROUS LIBRARY MANAGEMENT SYSTEM");
  console.log("========================================\n");

  // Initialize the library
  const library = new LibraryManagementSystem();
  library.initializeWithTestData();

  console.log("\n--- TEST 1: SEARCH BOOK ---");
  const searchResult1 = library.searchBooks("Tolkien");
  console.log(`Found ${searchResult1.count} book(s):`);
  searchResult1.books.forEach(book => {
    console.log(`  - ${book.bookName} by ${book.author} [${book.status}] at ${book.location}`);
  });

  console.log("\n--- TEST 2: SEARCH MEMBER ---");
  const memberSearch = library.searchMembers("Alice");
  console.log(`Found ${memberSearch.count} member(s):`);
  memberSearch.members.forEach(m => {
    console.log(`  - ${m.fullName} (${m.memberId}) - ${m.membershipType} - Books: ${m.borrowedBooks}`);
  });

  console.log("\n--- TEST 3: LOAN BOOK ---");
  const loanResult = library.loanBook("BK0001", "MEM0001", 15);
  console.log(loanResult.message);
  if (loanResult.success) {
    console.log(`  Due Date: ${loanResult.dueDate}`);
  }

  console.log("\n--- TEST 4: CHECK BOOK STATUS AFTER LOAN ---");
  const bookStatus = library.getBookDetails("BK0001");
  console.log(`Book: ${bookStatus.book.bookName}`);
  console.log(`Status: ${bookStatus.book.status}`);
  console.log(`Borrowed by: ${bookStatus.book.borrowedBy}`);
  console.log(`Due Date: ${bookStatus.book.dueDate}`);

  console.log("\n--- TEST 5: LOAN ANOTHER BOOK TO SAME MEMBER ---");
  const loanResult2 = library.loanBook("BK0006", "MEM0001", 20);
  console.log(loanResult2.message);

  console.log("\n--- TEST 6: RETURN BOOK ---");
  const returnResult = library.returnBook("BK0001");
  console.log(returnResult.message);
  if (returnResult.wasOverdue) {
    console.log(`  Fine Amount: $${returnResult.fineAmount.toFixed(2)}`);
  }

  console.log("\n--- TEST 7: ADD NEW BOOK ---");
  const newBook = new Book(
    "Atomic Habits",
    "Avery",
    "James Clear",
    "2018",
    "978-0735211292",
    "Self-Help-A",
    2,
    3
  );
  const addResult = library.addBook(newBook);
  console.log(addResult.message);
  console.log(`  Location: ${addResult.location}`);

  console.log("\n--- TEST 8: RESERVE A LENT BOOK ---");
  const reserveResult = library.reserveBook("BK0006", "MEM0002");
  console.log(reserveResult.message);

  console.log("\n--- TEST 9: GET LIBRARY STATISTICS ---");
  const stats = library.getLibraryStats();
  console.log(`📊 ${stats.libraryName} Statistics:`);
  console.log(`  📚 Books: ${stats.books.total} total, ${stats.books.available} available, ${stats.books.lentOut} lent out`);
  console.log(`  👥 Members: ${stats.members.total} total, ${stats.members.active} active`);
  console.log(`  📝 Transactions: ${stats.transactions.total} total, ${stats.transactions.active} active`);
  console.log(`  📈 Utilization Rate: ${stats.books.utilizationRate}`);

  console.log("\n--- TEST 10: GET MEMBER DETAILS ---");
  const memberDetails = library.getMemberDetails("MEM0001");
  console.log(`Member: ${memberDetails.member.fullName}`);
  console.log(`Email: ${memberDetails.member.email}`);
  console.log(`Membership: ${memberDetails.member.membershipType}`);
  console.log(`Books Borrowed: ${memberDetails.member.borrowedBooks.length}/${memberDetails.member.maxBooksAllowed}`);
  console.log(`Fines: $${memberDetails.member.fines.toFixed(2)}`);

  console.log("\n========================================");
  console.log("   ALL TESTS COMPLETED SUCCESSFULLY! ✅");
  console.log("========================================");
}

// Run tests
runTests();
