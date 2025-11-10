/**
 * LIBRARY MANAGEMENT SYSTEM - MAIN MODULE
 * Entry point for the library management system
 * Imports utilities, data, and executes tests
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Import utility functions
import {
  initializeData,
  addBook,
  addMember,
  getBookDetails,
  getMemberDetails,
  borrowBook,
  returnBook,
  displayAllMembers,
  displayAllBooks,
  printMemberDetails,
  printBookDetails
} from './Library_pro_refactored_util.js';

// ============================================================================
// LOAD DATA FROM JSON FILE
// ============================================================================

// Get current directory path (for ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load data from JSON file
const dataPath = join(__dirname, 'Library_pro_refactored_data.json');
const rawData = readFileSync(dataPath, 'utf-8');
const data = JSON.parse(rawData);

// Extract books and members
const libraryBooks = data.libraryBooks;
const libraryMembers = data.libraryMembers;

// ============================================================================
// INITIALIZATION
// ============================================================================

// Initialize utility functions with data references
initializeData(libraryBooks, libraryMembers);

// ============================================================================
// TEST SUITE
// ============================================================================

function runTests() {
  console.log("=== LIBRARY MANAGEMENT SYSTEM TESTS ===\n");

  // TEST 1: Display all members
  console.log("--- TEST 1: DISPLAY ALL MEMBERS ---");
  displayAllMembers();

  // TEST 2: Add new member
  console.log("--- TEST 2: ADD NEW MEMBER ---");
  console.log(addMember("John Doe", "john.doe@email.com", "555-0105"));
  console.log("");

  // TEST 3: Borrow a book
  console.log("--- TEST 3: BORROW A BOOK ---");
  console.log(borrowBook("The Secret History", "Donna Tartt", "978-0679733371", "MEM002"));
  console.log("");

  // TEST 4: Check book details after borrowing
  console.log("--- TEST 4: CHECK BOOK DETAILS AFTER BORROWING ---");
  const bookDetails = getBookDetails("The Secret History", "Donna Tartt", "978-0679733371");
  printBookDetails(bookDetails);

  // TEST 5: Check member details after borrowing
  console.log("--- TEST 5: CHECK MEMBER DETAILS AFTER BORROWING ---");
  const memberDetails1 = getMemberDetails("MEM002");
  printMemberDetails(memberDetails1);

  // TEST 6: Return a book
  console.log("--- TEST 6: RETURN A BOOK ---");
  console.log(returnBook("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "978-0062316097"));
  console.log("");

  // TEST 7: Check member after return
  console.log("--- TEST 7: CHECK MEMBER AFTER RETURN ---");
  const memberDetails2 = getMemberDetails("MEM001");
  if (memberDetails2.success) {
    console.log(`Member: ${memberDetails2.memberDetails.memberName}`);
    console.log(`Total Borrowed Books: ${memberDetails2.memberDetails.totalBorrowedBooks}\n`);
  }

  // TEST 8: Add a new book
  console.log("--- TEST 8: ADD A NEW BOOK WITH POSITION ---");
  console.log(addBook("1984", "George Orwell", "1949", "978-0451524935", "Dystopian-O", 1, 7));
  console.log("");

  // TEST 9: Display all books
  console.log("--- TEST 9: DISPLAY ALL BOOKS WITH POSITIONS ---");
  displayAllBooks();

  console.log("=== ALL TESTS COMPLETED ===");
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

// Run the test suite
runTests();
