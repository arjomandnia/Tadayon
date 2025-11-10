"""
LIBRARY MANAGEMENT SYSTEM - UTILITIES MODULE
Contains all utility functions, validation, and business logic
"""

from datetime import datetime, timedelta
from typing import Dict, List, Optional, Tuple


# ============================================================================
# CONFIGURATION & CONSTANTS
# ============================================================================

CONFIG = {
    'BORROW_PERIOD_DAYS': 15,
    'ID_PREFIX': {
        'BOOK': 'LIB',
        'MEMBER': 'MEM'
    },
    'ID_PADDING': 3
}

STATUS = {
    'AVAILABLE': 0,
    'LENT_OUT': 1,
    'RESERVED': 2,
    'MAINTENANCE': 3,
    'LOST': 4,
    'DAMAGED': 5
}

STATUS_LABELS = [
    'Available',      # 0
    'lent out',       # 1
    'Reserved',       # 2
    'Maintenance',    # 3
    'Lost',           # 4
    'Damaged'         # 5
]


# ============================================================================
# DATA MODELS (will be initialized from main file)
# ============================================================================

library_books = []
library_members = []


def initialize_data(books: List[Dict], members: List[Dict]) -> None:
    """
    Initialize data references from main module
    
    Args:
        books: Reference to library books list
        members: Reference to library members list
    """
    global library_books, library_members
    library_books = books
    library_members = members


# ============================================================================
# UTILITY FUNCTIONS
# ============================================================================

def get_current_date() -> str:
    """
    Get current date in ISO format (YYYY-MM-DD)
    
    Returns:
        Current date as string
    """
    return datetime.now().strftime('%Y-%m-%d')


def calculate_return_date(borrow_date: str, borrow_period: int) -> str:
    """
    Calculate return date based on borrow date and period
    
    Args:
        borrow_date: The borrow date in YYYY-MM-DD format
        borrow_period: Number of days for the loan period
        
    Returns:
        Return date in YYYY-MM-DD format
    """
    date = datetime.strptime(borrow_date, '%Y-%m-%d')
    return_date = date + timedelta(days=borrow_period)
    return return_date.strftime('%Y-%m-%d')


def generate_id(prefix: str, count: int) -> str:
    """
    Generate unique ID with prefix and padding
    
    Args:
        prefix: ID prefix (e.g., 'LIB', 'MEM')
        count: Current count for ID generation
        
    Returns:
        Generated ID
    """
    return f"{prefix}{str(count + 1).zfill(CONFIG['ID_PADDING'])}"


def format_location(shelf_name: str, shelf_level: int, shelf_column: int) -> str:
    """
    Format location string for display
    
    Args:
        shelf_name: Name of the shelf
        shelf_level: Level on the shelf
        shelf_column: Column position
        
    Returns:
        Formatted location string
    """
    return f"{shelf_name} - Level {shelf_level}, Column {shelf_column}"


def get_status_label(status_index: int) -> str:
    """
    Get status label from status index
    
    Args:
        status_index: Status index
        
    Returns:
        Status label
    """
    return STATUS_LABELS[status_index] if 0 <= status_index < len(STATUS_LABELS) else 'Unknown'


# ============================================================================
# SEARCH & LOOKUP FUNCTIONS
# ============================================================================

def search_book(book_name: str, book_writer: str, book_isbn_number: str) -> int:
    """
    Search for a book by name, writer, and ISBN
    
    Args:
        book_name: Book name (partial match)
        book_writer: Writer name (partial match)
        book_isbn_number: ISBN number (partial match)
        
    Returns:
        Index of found book, or -1 if not found
    """
    for index, book in enumerate(library_books):
        if (book_name.lower() in book['bookName'].lower() and
            book_writer.lower() in book['bookWriter'].lower() and
            book_isbn_number.lower() in book['bookIsbnNumber'].lower()):
            return index
    return -1


def search_member(search_term: str) -> int:
    """
    Search for a member by name, ID, or email
    
    Args:
        search_term: Search term (partial match)
        
    Returns:
        Index of found member, or -1 if not found
    """
    term = search_term.lower()
    for index, member in enumerate(library_members):
        if (term in member['memberName'].lower() or
            term in member['memberID'].lower() or
            term in member['memberEmail'].lower()):
            return index
    return -1


def find_borrower_info(book_id: str) -> Dict[str, str]:
    """
    Find borrower information for a book
    
    Args:
        book_id: Book library internal number
        
    Returns:
        Borrower info dict with name and dates
    """
    for member in library_members:
        for borrowed in member['borrowedBooks']:
            if borrowed['bookID'] == book_id:
                return {
                    'borrowersName': member['memberName'],
                    'borrowDate': borrowed['borrowDate'],
                    'returnDate': borrowed['returnDate']
                }
    return {
        'borrowersName': "N/A",
        'borrowDate': "N/A",
        'returnDate': "N/A"
    }


# ============================================================================
# VALIDATION FUNCTIONS
# ============================================================================

def build_status_error_message(book: Dict, expected_status_index: int) -> Dict:
    """
    Build error message for status mismatch
    
    Args:
        book: Book dictionary
        expected_status_index: Expected status index
        
    Returns:
        Error message dict
    """
    current_status = get_status_label(book['bookStatus'])
    expected_status = get_status_label(expected_status_index)
    
    if expected_status_index == STATUS['AVAILABLE'] and book['bookStatus'] == STATUS['LENT_OUT']:
        borrower_info = find_borrower_info(book['bookLibraryInternalNumber'])
        return {
            'isValid': False,
            'message': f"Error: Book \"{book['bookName']}\" is currently {current_status} by {borrower_info['borrowersName']}. Expected return: {borrower_info['returnDate']}."
        }
    
    if expected_status_index == STATUS['LENT_OUT'] and book['bookStatus'] == STATUS['AVAILABLE']:
        return {
            'isValid': False,
            'message': f"Error: Book \"{book['bookName']}\" is already {current_status} (not currently lent out)."
        }
    
    return {
        'isValid': False,
        'message': f"Error: Book \"{book['bookName']}\" status is {current_status}, expected {expected_status}."
    }


def validate_book(book_index: int, expected_status_index: Optional[int] = None) -> Dict:
    """
    Validate book existence and optionally check its status
    
    Args:
        book_index: Index of the book in library_books list
        expected_status_index: Expected status (None to skip check)
        
    Returns:
        Validation result dict with isValid flag and optional message
    """
    if book_index == -1:
        return {
            'isValid': False,
            'message': 'Error: Book not found with the provided details.'
        }
    
    book = library_books[book_index]
    
    if expected_status_index is not None and book['bookStatus'] != expected_status_index:
        return build_status_error_message(book, expected_status_index)
    
    return {'isValid': True, 'book': book}


def validate_member(member_id: str) -> Dict:
    """
    Validate member existence
    
    Args:
        member_id: Member ID to validate
        
    Returns:
        Validation result dict with isValid flag, optional message and member
    """
    member_index = next((i for i, m in enumerate(library_members) if m['memberID'] == member_id), -1)
    
    if member_index == -1:
        return {
            'isValid': False,
            'message': f"Error: Member with ID {member_id} not found."
        }
    
    return {
        'isValid': True,
        'member': library_members[member_index],
        'memberIndex': member_index
    }


# ============================================================================
# BOOK MANAGEMENT FUNCTIONS
# ============================================================================

def add_book(book_name: str, book_writer: str, book_publication_year: str,
             book_isbn_number: str, book_shelf_name: str, book_shelf_level: int,
             book_shelf_column: int) -> str:
    """
    Add a new book to the library
    
    Args:
        book_name: Name of the book
        book_writer: Author name
        book_publication_year: Publication year
        book_isbn_number: ISBN number
        book_shelf_name: Shelf name
        book_shelf_level: Shelf level
        book_shelf_column: Shelf column
        
    Returns:
        Success message with book ID and location
    """
    new_book = {
        'bookName': book_name,
        'bookWriter': book_writer,
        'bookPublicationYear': book_publication_year,
        'bookIsbnNumber': book_isbn_number,
        'bookLibraryInternalNumber': generate_id(CONFIG['ID_PREFIX']['BOOK'], len(library_books)),
        'bookShelfName': book_shelf_name,
        'bookShelfLevel': book_shelf_level,
        'bookShelfColumn': book_shelf_column,
        'bookStatus': STATUS['AVAILABLE']
    }
    
    library_books.append(new_book)
    
    location = format_location(new_book['bookShelfName'], new_book['bookShelfLevel'], new_book['bookShelfColumn'])
    return f"Book \"{new_book['bookName']}\" added with ID: {new_book['bookLibraryInternalNumber']} at {location}."


def get_book_details(book_name: str, book_writer: str, book_isbn_number: str) -> Dict:
    """
    Get detailed information about a book
    
    Args:
        book_name: Book name
        book_writer: Writer name
        book_isbn_number: ISBN number
        
    Returns:
        Result dict with success flag and book details or error message
    """
    book_index = search_book(book_name, book_writer, book_isbn_number)
    validation = validate_book(book_index)
    
    if not validation['isValid']:
        return {'success': False, 'message': validation['message']}
    
    book = validation['book']
    borrower_info = (find_borrower_info(book['bookLibraryInternalNumber'])
                     if book['bookStatus'] == STATUS['LENT_OUT']
                     else {'borrowersName': "N/A", 'borrowDate': "N/A", 'returnDate': "N/A"})
    
    return {
        'success': True,
        'bookDetails': {
            'bookName': book['bookName'],
            'bookWriter': book['bookWriter'],
            'bookPublicationYear': book['bookPublicationYear'],
            'bookIsbnNumber': book['bookIsbnNumber'],
            'bookLibraryInternalNumber': book['bookLibraryInternalNumber'],
            'bookStatus': get_status_label(book['bookStatus']),
            'bookStatusIndex': book['bookStatus'],
            'position': {
                'shelfName': book['bookShelfName'],
                'shelfLevel': book['bookShelfLevel'],
                'shelfColumn': book['bookShelfColumn'],
                'fullLocation': format_location(book['bookShelfName'], book['bookShelfLevel'], book['bookShelfColumn'])
            },
            'borrowInfo': borrower_info
        }
    }


# ============================================================================
# MEMBER MANAGEMENT FUNCTIONS
# ============================================================================

def add_member(member_name: str, member_email: str, member_phone: str) -> str:
    """
    Add a new member to the library
    
    Args:
        member_name: Member's full name
        member_email: Member's email address
        member_phone: Member's phone number
        
    Returns:
        Success message with member ID
    """
    new_member = {
        'memberName': member_name,
        'memberID': generate_id(CONFIG['ID_PREFIX']['MEMBER'], len(library_members)),
        'memberEmail': member_email,
        'memberPhone': member_phone,
        'memberJoinDate': get_current_date(),
        'borrowedBooks': []
    }
    
    library_members.append(new_member)
    return f"Member \"{new_member['memberName']}\" registered with ID: {new_member['memberID']}."


def get_member_details(member_id: str) -> Dict:
    """
    Get detailed information about a member
    
    Args:
        member_id: Member ID
        
    Returns:
        Result dict with success flag and member details or error message
    """
    validation = validate_member(member_id)
    
    if not validation['isValid']:
        return {'success': False, 'message': validation['message']}
    
    member = validation['member']
    
    return {
        'success': True,
        'memberDetails': {
            'memberName': member['memberName'],
            'memberID': member['memberID'],
            'memberEmail': member['memberEmail'],
            'memberPhone': member['memberPhone'],
            'memberJoinDate': member['memberJoinDate'],
            'borrowedBooks': member['borrowedBooks'],
            'totalBorrowedBooks': len(member['borrowedBooks'])
        }
    }


# ============================================================================
# TRANSACTION FUNCTIONS
# ============================================================================

def borrow_book(book_name: str, book_writer: str, book_isbn_number: str, member_id: str) -> str:
    """
    Process book borrowing transaction
    
    Args:
        book_name: Book name
        book_writer: Writer name
        book_isbn_number: ISBN number
        member_id: Member ID who is borrowing
        
    Returns:
        Success or error message
    """
    # Validate book
    book_index = search_book(book_name, book_writer, book_isbn_number)
    book_validation = validate_book(book_index)
    
    if not book_validation['isValid']:
        return book_validation['message']
    
    book = book_validation['book']
    
    # Check if book is already lent out
    if book['bookStatus'] == STATUS['LENT_OUT']:
        return f"Error: Book is already {get_status_label(STATUS['LENT_OUT'])}. Check book details for return date."
    
    # Validate member
    member_validation = validate_member(member_id)
    
    if not member_validation['isValid']:
        return member_validation['message']
    
    member = member_validation['member']
    
    # Process borrowing
    borrow_date = get_current_date()
    return_date = calculate_return_date(borrow_date, CONFIG['BORROW_PERIOD_DAYS'])
    
    book['bookStatus'] = STATUS['LENT_OUT']
    
    member['borrowedBooks'].append({
        'bookID': book['bookLibraryInternalNumber'],
        'bookName': book['bookName'],
        'borrowDate': borrow_date,
        'returnDate': return_date
    })
    
    return f"Success: \"{book['bookName']}\" lent out by {member['memberName']}. Return on: {return_date}."


def return_book(book_name: str, book_writer: str, book_isbn_number: str) -> str:
    """
    Process book return transaction
    
    Args:
        book_name: Book name
        book_writer: Writer name
        book_isbn_number: ISBN number
        
    Returns:
        Success or error message
    """
    book_index = search_book(book_name, book_writer, book_isbn_number)
    validation = validate_book(book_index)
    
    if not validation['isValid']:
        return validation['message']
    
    book = validation['book']
    
    # Check if book is available (not lent out)
    if book['bookStatus'] == STATUS['AVAILABLE']:
        return f"Error: Book \"{book['bookName']}\" is already {get_status_label(STATUS['AVAILABLE'])} (not currently lent out)."
    
    # Remove book from member's borrowed books
    for member in library_members:
        borrowed_books = member['borrowedBooks']
        for i, borrowed in enumerate(borrowed_books):
            if borrowed['bookID'] == book['bookLibraryInternalNumber']:
                borrowed_books.pop(i)
                break
    
    book['bookStatus'] = STATUS['AVAILABLE']
    
    location = format_location(book['bookShelfName'], book['bookShelfLevel'], book['bookShelfColumn'])
    return f"Success: \"{book['bookName']}\" returned and is now {get_status_label(STATUS['AVAILABLE'])} at {location}."


# ============================================================================
# DISPLAY & REPORTING FUNCTIONS
# ============================================================================

def display_all_members() -> None:
    """Display all members with their borrowed books"""
    print("--- ALL MEMBERS ---")
    for member in library_members:
        print(f"{member['memberID']} - {member['memberName']} ({member['memberEmail']})")
        print(f"   Joined: {member['memberJoinDate']}")
        print(f"   Borrowed Books: {len(member['borrowedBooks'])}")
        if member['borrowedBooks']:
            for book in member['borrowedBooks']:
                print(f"     - {book['bookName']} (Return: {book['returnDate']})")
        print()


def display_all_books() -> None:
    """Display all books with their positions and status"""
    print("--- ALL BOOKS ---")
    for book in library_books:
        print(f"{book['bookLibraryInternalNumber']} - \"{book['bookName']}\" by {book['bookWriter']}")
        print(f"   Location: {format_location(book['bookShelfName'], book['bookShelfLevel'], book['bookShelfColumn'])}")
        print(f"   Status: {get_status_label(book['bookStatus'])}\n")


def print_member_details(member_details: Dict) -> None:
    """
    Display member details in formatted output
    
    Args:
        member_details: Member details dict
    """
    if not member_details['success']:
        print(member_details['message'])
        return
    
    details = member_details['memberDetails']
    print(f"Member: {details['memberName']}")
    print(f"Email: {details['memberEmail']}")
    print(f"Total Borrowed Books: {details['totalBorrowedBooks']}")
    
    if details['borrowedBooks']:
        for book in details['borrowedBooks']:
            print(f"  - {book['bookName']} (Borrow: {book['borrowDate']}, Return: {book['returnDate']})")
    print()


def print_book_details(book_details: Dict) -> None:
    """
    Display book details in formatted output
    
    Args:
        book_details: Book details dict
    """
    if not book_details['success']:
        print(book_details['message'])
        return
    
    details = book_details['bookDetails']
    print(f"Book: {details['bookName']}")
    print(f"Status: {details['bookStatus']}")
    print(f"Location: {details['position']['fullLocation']}")
    print(f"Borrowed by: {details['borrowInfo']['borrowersName']}")
    print(f"Due Date: {details['borrowInfo']['returnDate']}\n")
