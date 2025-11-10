/**
 * LIBRARY MANAGEMENT SYSTEM - UTILITIES MODULE
 * Contains all utility functions, validation, and business logic
 */

// ============================================================================
// CONFIGURATION & CONSTANTS
// ============================================================================

export const CONFIG = {
  BORROW_PERIOD_DAYS: 15,
  ID_PREFIX: {
    BOOK: 'LIB',
    MEMBER: 'MEM'
  },
  ID_PADDING: 3
};

export const STATUS = {
  AVAILABLE: 0,
  LENT_OUT: 1,
  RESERVED: 2,
  MAINTENANCE: 3,
  LOST: 4,
  DAMAGED: 5
};

export const STATUS_LABELS = [
  'Available',      // 0
  'lent out',       // 1
  'Reserved',       // 2
  'Maintenance',    // 3
  'Lost',           // 4
  'Damaged'         // 5
];

// ============================================================================
// DATA MODELS (will be imported from main file)
// ============================================================================

let libraryBooks = [];
let libraryMembers = [];

/**
 * Initialize data references from main module
 * @param {Array} books - Reference to library books array
 * @param {Array} members - Reference to library members array
 */
export function initializeData(books, members) {
  libraryBooks = books;
  libraryMembers = members;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get current date in ISO format (YYYY-MM-DD)
 * @returns {string} Current date
 */
export function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Calculate return date based on borrow date and period
 * @param {string} borrowDate - The borrow date in YYYY-MM-DD format
 * @param {number} borrowPeriod - Number of days for the loan period
 * @returns {string} Return date in YYYY-MM-DD format
 */
export function calculateReturnDate(borrowDate, borrowPeriod) {
  const date = new Date(borrowDate);
  date.setDate(date.getDate() + borrowPeriod);
  return date.toISOString().split('T')[0];
}

/**
 * Generate unique ID with prefix and padding
 * @param {string} prefix - ID prefix (e.g., 'LIB', 'MEM')
 * @param {number} count - Current count for ID generation
 * @returns {string} Generated ID
 */
export function generateID(prefix, count) {
  return prefix + String(count + 1).padStart(CONFIG.ID_PADDING, '0');
}

/**
 * Format location string for display
 * @param {string} shelfName - Name of the shelf
 * @param {number} shelfLevel - Level on the shelf
 * @param {number} shelfColumn - Column position
 * @returns {string} Formatted location string
 */
export function formatLocation(shelfName, shelfLevel, shelfColumn) {
  return `${shelfName} - Level ${shelfLevel}, Column ${shelfColumn}`;
}

/**
 * Get status label from status index
 * @param {number} statusIndex - Status index
 * @returns {string} Status label
 */
export function getStatusLabel(statusIndex) {
  return STATUS_LABELS[statusIndex] || 'Unknown';
}

// ============================================================================
// SEARCH & LOOKUP FUNCTIONS
// ============================================================================

/**
 * Search for a book by name, writer, and ISBN
 * @param {string} bookName - Book name (partial match)
 * @param {string} bookWriter - Writer name (partial match)
 * @param {string} bookIsbnNumber - ISBN number (partial match)
 * @returns {number} Index of found book, or -1 if not found
 */
export function searchBook(bookName, bookWriter, bookIsbnNumber) {
  return libraryBooks.findIndex(book => 
    book.bookName.toLowerCase().includes(bookName.toLowerCase()) &&
    book.bookWriter.toLowerCase().includes(bookWriter.toLowerCase()) &&
    book.bookIsbnNumber.toLowerCase().includes(bookIsbnNumber.toLowerCase())
  );
}

/**
 * Search for a member by name, ID, or email
 * @param {string} searchTerm - Search term (partial match)
 * @returns {number} Index of found member, or -1 if not found
 */
export function searchMember(searchTerm) {
  const term = searchTerm.toLowerCase();
  return libraryMembers.findIndex(member => 
    member.memberName.toLowerCase().includes(term) ||
    member.memberID.toLowerCase().includes(term) ||
    member.memberEmail.toLowerCase().includes(term)
  );
}

/**
 * Find borrower information for a book
 * @param {string} bookID - Book library internal number
 * @returns {Object} Borrower info object with name and dates
 */
export function findBorrowerInfo(bookID) {
  for (const member of libraryMembers) {
    const borrowed = member.borrowedBooks.find(b => b.bookID === bookID);
    if (borrowed) {
      return {
        borrowersName: member.memberName,
        borrowDate: borrowed.borrowDate,
        returnDate: borrowed.returnDate
      };
    }
  }
  return {
    borrowersName: "N/A",
    borrowDate: "N/A",
    returnDate: "N/A"
  };
}

// ============================================================================
// VALIDATION FUNCTIONS
// ============================================================================

/**
 * Build error message for status mismatch
 * @param {Object} book - Book object
 * @param {number} expectedStatusIndex - Expected status index
 * @returns {Object} Error message object
 */
function buildStatusErrorMessage(book, expectedStatusIndex) {
  const currentStatus = getStatusLabel(book.bookStatus);
  const expectedStatus = getStatusLabel(expectedStatusIndex);
  
  if (expectedStatusIndex === STATUS.AVAILABLE && book.bookStatus === STATUS.LENT_OUT) {
    const borrowerInfo = findBorrowerInfo(book.bookLibraryInternalNumber);
    return { 
      isValid: false, 
      message: `Error: Book "${book.bookName}" is currently ${currentStatus} by ${borrowerInfo.borrowersName}. Expected return: ${borrowerInfo.returnDate}.` 
    };
  }
  
  if (expectedStatusIndex === STATUS.LENT_OUT && book.bookStatus === STATUS.AVAILABLE) {
    return { 
      isValid: false, 
      message: `Error: Book "${book.bookName}" is already ${currentStatus} (not currently lent out).` 
    };
  }
  
  return {
    isValid: false,
    message: `Error: Book "${book.bookName}" status is ${currentStatus}, expected ${expectedStatus}.`
  };
}

/**
 * Validate book existence and optionally check its status
 * @param {number} bookIndex - Index of the book in libraryBooks array
 * @param {number|null} expectedStatusIndex - Expected status (null to skip check)
 * @returns {Object} Validation result with isValid flag and optional message
 */
export function validateBook(bookIndex, expectedStatusIndex = null) {
  if (bookIndex === -1) {
    return { 
      isValid: false, 
      message: 'Error: Book not found with the provided details.' 
    };
  }
  
  const book = libraryBooks[bookIndex];
  
  if (expectedStatusIndex !== null && book.bookStatus !== expectedStatusIndex) {
    return buildStatusErrorMessage(book, expectedStatusIndex);
  }
  
  return { isValid: true, book };
}

/**
 * Validate member existence
 * @param {string} memberID - Member ID to validate
 * @returns {Object} Validation result with isValid flag, optional message and member
 */
export function validateMember(memberID) {
  const memberIndex = libraryMembers.findIndex(m => m.memberID === memberID);
  
  if (memberIndex === -1) {
    return { 
      isValid: false, 
      message: `Error: Member with ID ${memberID} not found.` 
    };
  }
  
  return { 
    isValid: true, 
    member: libraryMembers[memberIndex],
    memberIndex 
  };
}

// ============================================================================
// BOOK MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Add a new book to the library
 * @param {string} bookName - Name of the book
 * @param {string} bookWriter - Author name
 * @param {string} bookPublicationYear - Publication year
 * @param {string} bookIsbnNumber - ISBN number
 * @param {string} bookShelfName - Shelf name
 * @param {number} bookShelfLevel - Shelf level
 * @param {number} bookShelfColumn - Shelf column
 * @returns {string} Success message with book ID and location
 */
export function addBook(bookName, bookWriter, bookPublicationYear, bookIsbnNumber, 
                        bookShelfName, bookShelfLevel, bookShelfColumn) {
  const newBook = {
    bookName,
    bookWriter,
    bookPublicationYear,
    bookIsbnNumber,
    bookLibraryInternalNumber: generateID(CONFIG.ID_PREFIX.BOOK, libraryBooks.length),
    bookShelfName,
    bookShelfLevel,
    bookShelfColumn,
    bookStatus: STATUS.AVAILABLE
  };
  
  libraryBooks.push(newBook);
  
  const location = formatLocation(newBook.bookShelfName, newBook.bookShelfLevel, newBook.bookShelfColumn);
  return `Book "${newBook.bookName}" added with ID: ${newBook.bookLibraryInternalNumber} at ${location}.`;
}

/**
 * Get detailed information about a book
 * @param {string} bookName - Book name
 * @param {string} bookWriter - Writer name
 * @param {string} bookIsbnNumber - ISBN number
 * @returns {Object} Result object with success flag and book details or error message
 */
export function getBookDetails(bookName, bookWriter, bookIsbnNumber) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);
  const validation = validateBook(bookIndex);
  
  if (!validation.isValid) {
    return { success: false, message: validation.message };
  }
  
  const book = validation.book;
  const borrowerInfo = book.bookStatus === STATUS.LENT_OUT 
    ? findBorrowerInfo(book.bookLibraryInternalNumber)
    : { borrowersName: "N/A", borrowDate: "N/A", returnDate: "N/A" };
  
  return {
    success: true,
    bookDetails: {
      bookName: book.bookName,
      bookWriter: book.bookWriter,
      bookPublicationYear: book.bookPublicationYear,
      bookIsbnNumber: book.bookIsbnNumber,
      bookLibraryInternalNumber: book.bookLibraryInternalNumber,
      bookStatus: getStatusLabel(book.bookStatus),
      bookStatusIndex: book.bookStatus,
      position: {
        shelfName: book.bookShelfName,
        shelfLevel: book.bookShelfLevel,
        shelfColumn: book.bookShelfColumn,
        fullLocation: formatLocation(book.bookShelfName, book.bookShelfLevel, book.bookShelfColumn)
      },
      borrowInfo: borrowerInfo
    }
  };
}

// ============================================================================
// MEMBER MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Add a new member to the library
 * @param {string} memberName - Member's full name
 * @param {string} memberEmail - Member's email address
 * @param {string} memberPhone - Member's phone number
 * @returns {string} Success message with member ID
 */
export function addMember(memberName, memberEmail, memberPhone) {
  const newMember = {
    memberName,
    memberID: generateID(CONFIG.ID_PREFIX.MEMBER, libraryMembers.length),
    memberEmail,
    memberPhone,
    memberJoinDate: getCurrentDate(),
    borrowedBooks: []
  };
  
  libraryMembers.push(newMember);
  return `Member "${newMember.memberName}" registered with ID: ${newMember.memberID}.`;
}

/**
 * Get detailed information about a member
 * @param {string} memberID - Member ID
 * @returns {Object} Result object with success flag and member details or error message
 */
export function getMemberDetails(memberID) {
  const validation = validateMember(memberID);
  
  if (!validation.isValid) {
    return { success: false, message: validation.message };
  }
  
  const member = validation.member;
  
  return {
    success: true,
    memberDetails: {
      memberName: member.memberName,
      memberID: member.memberID,
      memberEmail: member.memberEmail,
      memberPhone: member.memberPhone,
      memberJoinDate: member.memberJoinDate,
      borrowedBooks: member.borrowedBooks,
      totalBorrowedBooks: member.borrowedBooks.length
    }
  };
}

// ============================================================================
// TRANSACTION FUNCTIONS
// ============================================================================

/**
 * Process book borrowing transaction
 * @param {string} bookName - Book name
 * @param {string} bookWriter - Writer name
 * @param {string} bookIsbnNumber - ISBN number
 * @param {string} memberID - Member ID who is borrowing
 * @returns {string} Success or error message
 */
export function borrowBook(bookName, bookWriter, bookIsbnNumber, memberID) {
  // Validate book
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);
  const bookValidation = validateBook(bookIndex);
  
  if (!bookValidation.isValid) {
    return bookValidation.message;
  }
  
  const book = bookValidation.book;
  
  // Check if book is already lent out
  if (book.bookStatus === STATUS.LENT_OUT) {
    return `Error: Book is already ${getStatusLabel(STATUS.LENT_OUT)}. Check book details for return date.`;
  }
  
  // Validate member
  const memberValidation = validateMember(memberID);
  
  if (!memberValidation.isValid) {
    return memberValidation.message;
  }
  
  const member = memberValidation.member;
  
  // Process borrowing
  const borrowDate = getCurrentDate();
  const returnDate = calculateReturnDate(borrowDate, CONFIG.BORROW_PERIOD_DAYS);
  
  book.bookStatus = STATUS.LENT_OUT;
  
  member.borrowedBooks.push({
    bookID: book.bookLibraryInternalNumber,
    bookName: book.bookName,
    borrowDate,
    returnDate
  });
  
  return `Success: "${book.bookName}" lent out by ${member.memberName}. Return on: ${returnDate}.`;
}

/**
 * Process book return transaction
 * @param {string} bookName - Book name
 * @param {string} bookWriter - Writer name
 * @param {string} bookIsbnNumber - ISBN number
 * @returns {string} Success or error message
 */
export function returnBook(bookName, bookWriter, bookIsbnNumber) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);
  const validation = validateBook(bookIndex);
  
  if (!validation.isValid) {
    return validation.message;
  }
  
  const book = validation.book;
  
  // Check if book is available (not lent out)
  if (book.bookStatus === STATUS.AVAILABLE) {
    return `Error: Book "${book.bookName}" is already ${getStatusLabel(STATUS.AVAILABLE)} (not currently lent out).`;
  }
  
  // Remove book from member's borrowed books
  for (const member of libraryMembers) {
    const borrowedIndex = member.borrowedBooks.findIndex(b => b.bookID === book.bookLibraryInternalNumber);
    if (borrowedIndex !== -1) {
      member.borrowedBooks.splice(borrowedIndex, 1);
      break;
    }
  }
  
  book.bookStatus = STATUS.AVAILABLE;
  
  const location = formatLocation(book.bookShelfName, book.bookShelfLevel, book.bookShelfColumn);
  return `Success: "${book.bookName}" returned and is now ${getStatusLabel(STATUS.AVAILABLE)} at ${location}.`;
}

// ============================================================================
// DISPLAY & REPORTING FUNCTIONS
// ============================================================================

/**
 * Display all members with their borrowed books
 */
export function displayAllMembers() {
  console.log("--- ALL MEMBERS ---");
  libraryMembers.forEach(member => {
    console.log(`${member.memberID} - ${member.memberName} (${member.memberEmail})`);
    console.log(`   Joined: ${member.memberJoinDate}`);
    console.log(`   Borrowed Books: ${member.borrowedBooks.length}`);
    if (member.borrowedBooks.length > 0) {
      member.borrowedBooks.forEach(book => {
        console.log(`     - ${book.bookName} (Return: ${book.returnDate})`);
      });
    }
    console.log("");
  });
}

/**
 * Display all books with their positions and status
 */
export function displayAllBooks() {
  console.log("--- ALL BOOKS ---");
  libraryBooks.forEach(book => {
    console.log(`${book.bookLibraryInternalNumber} - "${book.bookName}" by ${book.bookWriter}`);
    console.log(`   Location: ${formatLocation(book.bookShelfName, book.bookShelfLevel, book.bookShelfColumn)}`);
    console.log(`   Status: ${getStatusLabel(book.bookStatus)}\n`);
  });
}

/**
 * Display member details in formatted output
 * @param {Object} memberDetails - Member details object
 */
export function printMemberDetails(memberDetails) {
  if (!memberDetails.success) {
    console.log(memberDetails.message);
    return;
  }
  
  const details = memberDetails.memberDetails;
  console.log(`Member: ${details.memberName}`);
  console.log(`Email: ${details.memberEmail}`);
  console.log(`Total Borrowed Books: ${details.totalBorrowedBooks}`);
  
  if (details.borrowedBooks.length > 0) {
    details.borrowedBooks.forEach(book => {
      console.log(`  - ${book.bookName} (Borrow: ${book.borrowDate}, Return: ${book.returnDate})`);
    });
  }
  console.log("");
}

/**
 * Display book details in formatted output
 * @param {Object} bookDetails - Book details object
 */
export function printBookDetails(bookDetails) {
  if (!bookDetails.success) {
    console.log(bookDetails.message);
    return;
  }
  
  const details = bookDetails.bookDetails;
  console.log(`Book: ${details.bookName}`);
  console.log(`Status: ${details.bookStatus}`);
  console.log(`Location: ${details.position.fullLocation}`);
  console.log(`Borrowed by: ${details.borrowInfo.borrowersName}`);
  console.log(`Due Date: ${details.borrowInfo.returnDate}\n`);
}
