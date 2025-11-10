"""
LIBRARY MANAGEMENT SYSTEM - MAIN MODULE
Entry point for the library management system
Imports utilities, data, and executes tests
"""

import json
import os
from pathlib import Path

# Import utility functions
from library_pro_refactored_util import (
    initialize_data,
    add_book,
    add_member,
    get_book_details,
    get_member_details,
    borrow_book,
    return_book,
    display_all_members,
    display_all_books,
    print_member_details,
    print_book_details
)


# ============================================================================
# LOAD DATA FROM JSON FILE
# ============================================================================

def load_data():
    """Load library data from JSON file"""
    # Get current directory path
    current_dir = Path(__file__).parent
    data_path = current_dir / 'library_pro_refactored_data.json'
    
    # Load data from JSON file
    with open(data_path, 'r', encoding='utf-8') as file:
        data = json.load(file)
    
    return data['libraryBooks'], data['libraryMembers']


# ============================================================================
# TEST SUITE
# ============================================================================

def run_tests():
    """Run comprehensive test suite for library management system"""
    print("=== LIBRARY MANAGEMENT SYSTEM TESTS ===\n")
    
    # TEST 1: Display all members
    print("--- TEST 1: DISPLAY ALL MEMBERS ---")
    display_all_members()
    
    # TEST 2: Add new member
    print("--- TEST 2: ADD NEW MEMBER ---")
    print(add_member("John Doe", "john.doe@email.com", "555-0105"))
    print()
    
    # TEST 3: Borrow a book
    print("--- TEST 3: BORROW A BOOK ---")
    print(borrow_book("The Secret History", "Donna Tartt", "978-0679733371", "MEM002"))
    print()
    
    # TEST 4: Check book details after borrowing
    print("--- TEST 4: CHECK BOOK DETAILS AFTER BORROWING ---")
    book_details = get_book_details("The Secret History", "Donna Tartt", "978-0679733371")
    print_book_details(book_details)
    
    # TEST 5: Check member details after borrowing
    print("--- TEST 5: CHECK MEMBER DETAILS AFTER BORROWING ---")
    member_details1 = get_member_details("MEM002")
    print_member_details(member_details1)
    
    # TEST 6: Return a book
    print("--- TEST 6: RETURN A BOOK ---")
    print(return_book("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "978-0062316097"))
    print()
    
    # TEST 7: Check member after return
    print("--- TEST 7: CHECK MEMBER AFTER RETURN ---")
    member_details2 = get_member_details("MEM001")
    if member_details2['success']:
        print(f"Member: {member_details2['memberDetails']['memberName']}")
        print(f"Total Borrowed Books: {member_details2['memberDetails']['totalBorrowedBooks']}\n")
    
    # TEST 8: Add a new book
    print("--- TEST 8: ADD A NEW BOOK WITH POSITION ---")
    print(add_book("1984", "George Orwell", "1949", "978-0451524935", "Dystopian-O", 1, 7))
    print()
    
    # TEST 9: Display all books
    print("--- TEST 9: DISPLAY ALL BOOKS WITH POSITIONS ---")
    display_all_books()
    
    print("=== ALL TESTS COMPLETED ===")


# ============================================================================
# MAIN EXECUTION
# ============================================================================

def main():
    """Main entry point"""
    # Load data from JSON file
    library_books, library_members = load_data()
    
    # Initialize utility functions with data references
    initialize_data(library_books, library_members)
    
    # Run the test suite
    run_tests()


if __name__ == "__main__":
    main()
