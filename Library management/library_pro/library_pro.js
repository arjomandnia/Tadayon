// Library Books Array
const libraryBooks = [
  {
    bookName: "The Secret History",
    bookWriter: "Donna Tartt",
    bookPublicationYear: "1992",
    bookIsbnNumber: "978-0679733371",
    bookLibraryInternalNumber: "LIB001",
    bookShelfName: "Modern-Lit",
    bookShelfLevel: 2,
    bookShelfColumn: 3,
    bookStatus: 0 // Available
  },
  {
    bookName: "Sapiens: A Brief History of Humankind",
    bookWriter: "Yuval Noah Harari",
    bookPublicationYear: "2014",
    bookIsbnNumber: "978-0062316097",
    bookLibraryInternalNumber: "LIB002",
    bookShelfName: "Non-Fiction-H",
    bookShelfLevel: 3,
    bookShelfColumn: 1,
    bookStatus: 1 // lent out
  },
  {
    bookName: "To Kill a Mockingbird",
    bookWriter: "Harper Lee",
    bookPublicationYear: "1960",
    bookIsbnNumber: "978-0061120084",
    bookLibraryInternalNumber: "LIB003",
    bookShelfName: "Classic-Lit",
    bookShelfLevel: 1,
    bookShelfColumn: 5,
    bookStatus: 0 // Available
  },
  {
    bookName: "The Lord of the Rings: The Fellowship of the Ring",
    bookWriter: "J.R.R. Tolkien",
    bookPublicationYear: "1954",
    bookIsbnNumber: "978-0618260214",
    bookLibraryInternalNumber: "LIB004",
    bookShelfName: "Fantasy-T",
    bookShelfLevel: 2,
    bookShelfColumn: 2,
    bookStatus: 0 // Available
  },
  {
    bookName: "Educated: A Memoir",
    bookWriter: "Tara Westover",
    bookPublicationYear: "2018",
    bookIsbnNumber: "978-0399590504",
    bookLibraryInternalNumber: "LIB005",
    bookShelfName: "Biography-W",
    bookShelfLevel: 3,
    bookShelfColumn: 4,
    bookStatus: 0 // Available
  }
];

// Library Members Array
const libraryMembers = [
  {
    memberName: "Alice Smith",
    memberID: "MEM001",
    memberEmail: "alice.smith@email.com",
    memberPhone: "555-0101",
    memberJoinDate: "2024-01-15",
    borrowedBooks: [
      {
        bookID: "LIB002",
        bookName: "Sapiens: A Brief History of Humankind",
        borrowDate: "2025-09-20",
        returnDate: "2025-10-20"
      }
    ]
  },
  {
    memberName: "Bob Johnson",
    memberID: "MEM002",
    memberEmail: "bob.johnson@email.com",
    memberPhone: "555-0102",
    memberJoinDate: "2024-03-20",
    borrowedBooks: []
  },
  {
    memberName: "Carol White",
    memberID: "MEM003",
    memberEmail: "carol.white@email.com",
    memberPhone: "555-0103",
    memberJoinDate: "2024-06-10",
    borrowedBooks: []
  },
  {
    memberName: "David Brown",
    memberID: "MEM004",
    memberEmail: "david.brown@email.com",
    memberPhone: "555-0104",
    memberJoinDate: "2024-08-05",
    borrowedBooks: []
  }
];

// Define a standard loan period: 15 days
const borrowPeriod = 15;

// Book Status Array - Use indices to refer to status
const bookStatus = [
  "Available",      // Index 0
  "lent out",       // Index 1
  "Reserved",       // Index 2
  "Maintenance",    // Index 3
  "Lost",           // Index 4
  "Damaged"         // Index 5
];

//Function to Calculate Return Date
function calculateReturnDate(borrowDate, borrowPeriod) {
    const borrow = new Date(borrowDate);
    const returnDate = new Date(borrowDate);
    returnDate.setDate(borrow.getDate() + borrowPeriod);
    return returnDate.toISOString().split('T')[0]; // Return formatted string
}

// Add Book Function
function addBook(bookName, bookWriter, bookPublicationYear, bookIsbnNumber, bookShelfName, bookShelfLevel, bookShelfColumn) {
  const bookLibraryInternalNumber = "LIB" + String(libraryBooks.length + 1).padStart(3, '0');
  
  const newBook = {
    bookName: bookName,
    bookWriter: bookWriter,
    bookPublicationYear: bookPublicationYear,
    bookIsbnNumber: bookIsbnNumber,
    bookLibraryInternalNumber: bookLibraryInternalNumber,
    bookShelfName: bookShelfName,
    bookShelfLevel: bookShelfLevel,
    bookShelfColumn: bookShelfColumn,
    bookStatus: 0 // Available
  };
  
  libraryBooks.push(newBook);
  return `Book "${newBook.bookName}" added with ID: ${newBook.bookLibraryInternalNumber} at ${newBook.bookShelfName} - Level ${newBook.bookShelfLevel}, Column ${newBook.bookShelfColumn}.`;
}

// Add Member Function
function addMember(memberName, memberEmail, memberPhone) {
  const memberID = "MEM" + String(libraryMembers.length + 1).padStart(3, '0');
  
  const newMember = {
    memberName: memberName,
    memberID: memberID,
    memberEmail: memberEmail,
    memberPhone: memberPhone,
    memberJoinDate: new Date().toISOString().split('T')[0],
    borrowedBooks: []
  };
  
  libraryMembers.push(newMember);
  return `Member "${newMember.memberName}" registered with ID: ${newMember.memberID}.`;
}

// Search Member Function
function searchMember(searchTerm) {
  const term = searchTerm.toLowerCase();
  const foundMemberIndex = libraryMembers.findIndex(member => 
    member.memberName.toLowerCase().includes(term) ||
    member.memberID.toLowerCase().includes(term) ||
    member.memberEmail.toLowerCase().includes(term)
  );
  
  return foundMemberIndex;
}

// Get Member Details Function
function getMemberDetails(memberID) {
  const memberIndex = libraryMembers.findIndex(member => member.memberID === memberID);
  
  if (memberIndex === -1) {
    return { success: false, message: "Member not found." };
  }
  
  const member = libraryMembers[memberIndex];
  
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

// Search Book index Function
function searchBook(bookName, bookWriter, bookIsbnNumber) {
  const foundBookIndex = libraryBooks.findIndex(book => 
    book.bookName.toLowerCase().includes(bookName.toLowerCase()) &&
    book.bookWriter.toLowerCase().includes(bookWriter.toLowerCase()) &&
    book.bookIsbnNumber.toLowerCase().includes(bookIsbnNumber.toLowerCase())
  );

  return foundBookIndex;
}

// Validate Book Existence and Status Function
function validateBook(bookIndex, expectedStatusIndex = null) {
  if (bookIndex === -1) {
    return { isValid: false, message: `Error: Book not found with the provided details.` };
  }
  
  const book = libraryBooks[bookIndex];
  
  if (expectedStatusIndex !== null && book.bookStatus !== expectedStatusIndex) {
    if (expectedStatusIndex === 0 && book.bookStatus === 1) { // Expected Available but is lent out
      // Find borrower info
      let borrowerInfo = "Unknown";
      let returnDate = "Unknown";
      for (let member of libraryMembers) {
        const borrowed = member.borrowedBooks.find(b => b.bookID === book.bookLibraryInternalNumber);
        if (borrowed) {
          borrowerInfo = member.memberName;
          returnDate = borrowed.returnDate;
          break;
        }
      }
      return { 
        isValid: false, 
        message: `Error: Book "${book.bookName}" is currently ${bookStatus[book.bookStatus]} by ${borrowerInfo}. Expected return: ${returnDate}.` 
      };
    } else if (expectedStatusIndex === 1 && book.bookStatus === 0) { // Expected lent out but is Available
      return { 
        isValid: false, 
        message: `Error: Book "${book.bookName}" is already ${bookStatus[book.bookStatus]} (not currently lent out).` 
      };
    } else {
      return {
        isValid: false,
        message: `Error: Book "${book.bookName}" status is ${bookStatus[book.bookStatus]}, expected ${bookStatus[expectedStatusIndex]}.`
      };
    }
  }
  
  return { isValid: true, book: book };
}

// Get Book Details with Position Function
function getBookDetails(bookName, bookWriter, bookIsbnNumber) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);
  
  const validation = validateBook(bookIndex);
  if (!validation.isValid) {
    return { success: false, message: validation.message };
  }
  
  const book = validation.book;
  
  // Find borrower info from members array
  let borrowerInfo = {
    borrowersName: "N/A",
    borrowDate: "N/A",
    returnDate: "N/A"
  };
  
  if (book.bookStatus === 1) { // lent out
    for (let member of libraryMembers) {
      const borrowed = member.borrowedBooks.find(b => b.bookID === book.bookLibraryInternalNumber);
      if (borrowed) {
        borrowerInfo = {
          borrowersName: member.memberName,
          borrowDate: borrowed.borrowDate,
          returnDate: borrowed.returnDate
        };
        break;
      }
    }
  }
  
  return {
    success: true,
    bookDetails: {
      bookName: book.bookName,
      bookWriter: book.bookWriter,
      bookPublicationYear: book.bookPublicationYear,
      bookIsbnNumber: book.bookIsbnNumber,
      bookLibraryInternalNumber: book.bookLibraryInternalNumber,
      bookStatus: bookStatus[book.bookStatus], // Convert index to status string
      bookStatusIndex: book.bookStatus, // Include the index
      position: {
        shelfName: book.bookShelfName,
        shelfLevel: book.bookShelfLevel,
        shelfColumn: book.bookShelfColumn,
        fullLocation: `${book.bookShelfName} - Level ${book.bookShelfLevel}, Column ${book.bookShelfColumn}`
      },
      borrowInfo: borrowerInfo
    }
  };
}

// Borrow Book Function
function borrowedBook(bookName, bookWriter, bookIsbnNumber, memberID) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);

  const validation = validateBook(bookIndex);
  if (!validation.isValid) {
    return validation.message;
  }

  const book = validation.book;

  // Find member
  const memberIndex = libraryMembers.findIndex(member => member.memberID === memberID);
  if (memberIndex === -1) {
    return `Error: Member with ID ${memberID} not found.`;
  }
  
  const member = libraryMembers[memberIndex];

  if (book.bookStatus === 1) { // 1 = lent out
    return `Error: Book is already ${bookStatus[1]}. Check book details for return date.`;
  }

  // Set the borrowing details
  const borrowDate = new Date().toISOString().split('T')[0];
  const returnDate = calculateReturnDate(borrowDate, borrowPeriod);
  
  book.bookStatus = 1; // lent out
  
  // Add book to member's borrowed books
  member.borrowedBooks.push({
    bookID: book.bookLibraryInternalNumber,
    bookName: book.bookName,
    borrowDate: borrowDate,
    returnDate: returnDate
  });

  return `Success: "${book.bookName}" lent out by ${member.memberName}. Return on: ${returnDate}.`;
}

// Return Book Function
function returnBook(bookName, bookWriter, bookIsbnNumber) {
  const bookIndex = searchBook(bookName, bookWriter, bookIsbnNumber);
  
  const validation = validateBook(bookIndex);
  if (!validation.isValid) {
    return validation.message;
  }
  
  const book = validation.book;
  
  if (book.bookStatus === 0) { // 0 = Available
    return `Error: Book "${book.bookName}" is already ${bookStatus[0]} (not currently lent out).`;
  }
  
  // Find and remove book from member's borrowed books
  for (let member of libraryMembers) {
    const borrowedIndex = member.borrowedBooks.findIndex(b => b.bookID === book.bookLibraryInternalNumber);
    if (borrowedIndex !== -1) {
      member.borrowedBooks.splice(borrowedIndex, 1);
      break;
    }
  }
  
  book.bookStatus = 0; // Available
  return `Success: "${book.bookName}" returned and is now ${bookStatus[0]} at ${book.bookShelfName} - Level ${book.bookShelfLevel}, Column ${book.bookShelfColumn}.`;
}

// --- Testing Section ---
console.log("=== LIBRARY MANAGEMENT SYSTEM TESTS ===\n");

console.log("--- TEST 1: DISPLAY ALL MEMBERS ---");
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

console.log("--- TEST 2: ADD NEW MEMBER ---");
console.log(addMember("John Doe", "john.doe@email.com", "555-0105"));
console.log("");

console.log("--- TEST 3: BORROW A BOOK ---");
console.log(borrowedBook("The Secret History", "Donna Tartt", "978-0679733371", "MEM002"));
console.log("");

console.log("--- TEST 4: CHECK BOOK DETAILS AFTER BORROWING ---");
const bookDetails2 = getBookDetails("The Secret History", "Donna Tartt", "978-0679733371");
if (bookDetails2.success) {
  console.log(`Book: ${bookDetails2.bookDetails.bookName}`);
  console.log(`Status: ${bookDetails2.bookDetails.bookStatus}`);
  console.log(`Location: ${bookDetails2.bookDetails.position.fullLocation}`);
  console.log(`Borrowed by: ${bookDetails2.bookDetails.borrowInfo.borrowersName}`);
  console.log(`Due Date: ${bookDetails2.bookDetails.borrowInfo.returnDate}\n`);
}

console.log("--- TEST 5: CHECK MEMBER DETAILS AFTER BORROWING ---");
const memberDetails1 = getMemberDetails("MEM002");
if (memberDetails1.success) {
  console.log(`Member: ${memberDetails1.memberDetails.memberName}`);
  console.log(`Email: ${memberDetails1.memberDetails.memberEmail}`);
  console.log(`Total Borrowed Books: ${memberDetails1.memberDetails.totalBorrowedBooks}`);
  memberDetails1.memberDetails.borrowedBooks.forEach(book => {
    console.log(`  - ${book.bookName} (Borrow: ${book.borrowDate}, Return: ${book.returnDate})`);
  });
  console.log("");
}

console.log("--- TEST 6: RETURN A BOOK ---");
console.log(returnBook("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "978-0062316097"));
console.log("");

console.log("--- TEST 7: CHECK MEMBER AFTER RETURN ---");
const memberDetails2 = getMemberDetails("MEM001");
if (memberDetails2.success) {
  console.log(`Member: ${memberDetails2.memberDetails.memberName}`);
  console.log(`Total Borrowed Books: ${memberDetails2.memberDetails.totalBorrowedBooks}\n`);
}

console.log("--- TEST 8: ADD A NEW BOOK WITH POSITION ---");
console.log(addBook("1984", "George Orwell", "1949", "978-0451524935", "Dystopian-O", 1, 7));
console.log("");

console.log("--- TEST 9: DISPLAY ALL BOOKS WITH POSITIONS ---");
libraryBooks.forEach(book => {
  console.log(`${book.bookLibraryInternalNumber} - "${book.bookName}" by ${book.bookWriter}`);
  console.log(`   Location: ${book.bookShelfName} - Level ${book.bookShelfLevel}, Column ${book.bookShelfColumn}`);
  console.log(`   Status: ${bookStatus[book.bookStatus]}\n`);
});

console.log("=== ALL TESTS COMPLETED ===");
