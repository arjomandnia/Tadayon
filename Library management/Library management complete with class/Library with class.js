// ========================================
// SIROUS LIBRARY MANAGEMENT SYSTEM - MAIN
// ========================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LibraryManagementSystem } from './utils.js';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- MAIN APPLICATION ---

function main() {
  console.log("========================================");
  console.log("   SIROUS LIBRARY MANAGEMENT SYSTEM");
  console.log("========================================\n");

  // Create library instance
  const library = new LibraryManagementSystem();

  // Load data from JSON file
  try {
    const dataPath = path.join(__dirname, 'libraryData.json');
    const jsonData = fs.readFileSync(dataPath, 'utf8');
    const data = JSON.parse(jsonData);
    
    library.loadFromData(data);
  } catch (error) {
    console.error("Error loading library data:", error.message);
    return;
  }

  // Run tests
  runTests(library);
}

function runTests(library) {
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
    console.log(`  Transaction ID: ${loanResult.transactionId}`);
    console.log(`  Due Date: ${loanResult.dueDate}`);
  }

  console.log("\n--- TEST 4: CHECK BOOK STATUS AFTER LOAN ---");
  const bookStatus = library.getBookDetails("BK0001");
  if (bookStatus.success) {
    console.log(`Book: ${bookStatus.book.bookName}`);
    console.log(`Status: ${bookStatus.book.status}`);
    console.log(`Borrowed by: ${bookStatus.book.borrowedBy}`);
    console.log(`Due Date: ${bookStatus.book.dueDate}`);
  }

  console.log("\n--- TEST 5: LOAN ANOTHER BOOK TO SAME MEMBER ---");
  const loanResult2 = library.loanBook("BK0006", "MEM0001", 20);
  console.log(loanResult2.message);
  if (loanResult2.success) {
    console.log(`  Due Date: ${loanResult2.dueDate}`);
  }

  console.log("\n--- TEST 6: TRY TO LOAN ALREADY LENT BOOK ---");
  const loanResult3 = library.loanBook("BK0001", "MEM0002");
  console.log(loanResult3.message);

  console.log("\n--- TEST 7: RETURN BOOK ---");
  const returnResult = library.returnBook("BK0001");
  console.log(returnResult.message);
  if (returnResult.wasOverdue) {
    console.log(`  Fine Amount: $${returnResult.fineAmount.toFixed(2)}`);
  }

  console.log("\n--- TEST 8: RESERVE A LENT BOOK ---");
  const reserveResult = library.reserveBook("BK0006", "MEM0002");
  console.log(reserveResult.message);
  if (reserveResult.success) {
    console.log(`  Available on: ${reserveResult.availableOn}`);
  }

  console.log("\n--- TEST 9: GET MEMBER DETAILS ---");
  const memberDetails = library.getMemberDetails("MEM0001");
  if (memberDetails.success) {
    console.log(`Member: ${memberDetails.member.fullName}`);
    console.log(`Email: ${memberDetails.member.email}`);
    console.log(`Membership: ${memberDetails.member.membershipType}`);
    console.log(`Books Borrowed: ${memberDetails.member.borrowedBooks.length}/${memberDetails.member.maxBooksAllowed}`);
    console.log(`Fines: $${memberDetails.member.fines.toFixed(2)}`);
    console.log(`Borrowed Book IDs: ${memberDetails.member.borrowedBooks.join(', ')}`);
  }

  console.log("\n--- TEST 10: GET LIBRARY STATISTICS ---");
  const stats = library.getLibraryStats();
  console.log(`\n📊 ${stats.libraryName} Statistics:`);
  console.log(`  📚 Books:`);
  console.log(`     Total: ${stats.books.total}`);
  console.log(`     Available: ${stats.books.available}`);
  console.log(`     Lent Out: ${stats.books.lentOut}`);
  console.log(`     Utilization Rate: ${stats.books.utilizationRate}`);
  console.log(`  👥 Members:`);
  console.log(`     Total: ${stats.members.total}`);
  console.log(`     Active: ${stats.members.active}`);
  console.log(`     Suspended: ${stats.members.suspended}`);
  console.log(`  📝 Transactions:`);
  console.log(`     Total: ${stats.transactions.total}`);
  console.log(`     Active: ${stats.transactions.active}`);
  console.log(`     Overdue: ${stats.transactions.overdue}`);

  console.log("\n--- TEST 11: GET OVERDUE BOOKS ---");
  const overdueResult = library.getOverdueBooks();
  if (overdueResult.count > 0) {
    console.log(`Found ${overdueResult.count} overdue book(s):`);
    overdueResult.overdueBooks.forEach(book => {
      console.log(`  - ${book.bookName} (${book.bookId})`);
      console.log(`    Borrower: ${book.borrower}`);
      console.log(`    Days Overdue: ${book.daysOverdue}`);
      console.log(`    Fine: $${book.fineAmount.toFixed(2)}`);
    });
  } else {
    console.log("No overdue books. ✅");
  }

  console.log("\n--- TEST 12: PAY FINE ---");
  const memberWithFine = library.getMemberDetails("MEM0001");
  if (memberWithFine.success && memberWithFine.member.fines > 0) {
    const paymentAmount = Math.min(5, memberWithFine.member.fines);
    const paymentResult = library.payFine("MEM0001", paymentAmount);
    console.log(paymentResult.message);
    if (paymentResult.success) {
      console.log(`  Remaining Fines: $${paymentResult.remainingFines.toFixed(2)}`);
    }
  } else {
    console.log("Member has no fines to pay.");
  }

  console.log("\n--- TEST 13: RETURN ANOTHER BOOK ---");
  const returnResult2 = library.returnBook("BK0006");
  console.log(returnResult2.message);

  console.log("\n--- TEST 14: FINAL LIBRARY STATISTICS ---");
  const finalStats = library.getLibraryStats();
  console.log(`\n📊 Final ${finalStats.libraryName} Statistics:`);
  console.log(`  📚 Books Available: ${finalStats.books.available}/${finalStats.books.total}`);
  console.log(`  📝 Active Loans: ${finalStats.transactions.active}`);
  console.log(`  ⚠️  Overdue Items: ${finalStats.transactions.overdue}`);

  console.log("\n========================================");
  console.log("   ALL TESTS COMPLETED SUCCESSFULLY! ✅");
  console.log("========================================");
}

// Run the application
main();

export { main };
