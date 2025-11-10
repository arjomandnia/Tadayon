# ========================================
# SIROUS LIBRARY MANAGEMENT SYSTEM
# ========================================

from datetime import datetime, timedelta
from typing import List, Dict, Optional

# --- CLASSES ---

# Book Class
class Book:
    def __init__(self, book_name: str, writer: str, author: str, publication_year: str, 
                 isbn: str, shelf_name: str, shelf_level: int, shelf_column: int):
        self.book_id: Optional[str] = None  # Will be assigned when added to library
        self.book_name = book_name
        self.writer = writer  # Publisher
        self.author = author
        self.publication_year = publication_year
        self.isbn = isbn
        self.shelf_name = shelf_name
        self.shelf_level = shelf_level
        self.shelf_column = shelf_column
        self.status = "Available"  # Available, Lent Out, Reserved, Under Maintenance
        self.borrower_id: Optional[str] = None
        self.borrow_date: Optional[str] = None
        self.due_date: Optional[str] = None
        self.reserved_by: Optional[str] = None

    def get_full_location(self) -> str:
        return f"{self.shelf_name} - Level {self.shelf_level}, Column {self.shelf_column}"


# Member Class
class Member:
    def __init__(self, first_name: str, last_name: str, email: str, 
                 phone: str, membership_type: str = "Standard"):
        self.member_id: Optional[str] = None  # Will be assigned when registered
        self.first_name = first_name
        self.last_name = last_name
        self.full_name = f"{first_name} {last_name}"
        self.email = email
        self.phone = phone
        self.membership_type = membership_type  # Standard, Premium, Student
        self.registration_date = datetime.now().strftime('%Y-%m-%d')
        self.borrowed_books: List[str] = []  # Array of book IDs
        self.borrow_history: List[Dict] = []
        self.status = "Active"  # Active, Suspended, Expired
        self.fines = 0.0

    def get_max_books_allowed(self) -> int:
        if self.membership_type == "Premium":
            return 10
        elif self.membership_type == "Student":
            return 5
        else:
            return 3


# Loan Transaction Class
class LoanTransaction:
    def __init__(self, book_id: str, member_id: str, loan_period: int):
        self.transaction_id: Optional[str] = None
        self.book_id = book_id
        self.member_id = member_id
        self.borrow_date = datetime.now().strftime('%Y-%m-%d')
        self.due_date = self.calculate_due_date(loan_period)
        self.return_date: Optional[str] = None
        self.status = "Active"  # Active, Returned, Overdue
        self.fine_amount = 0.0

    def calculate_due_date(self, loan_period: int) -> str:
        due = datetime.now() + timedelta(days=loan_period)
        return due.strftime('%Y-%m-%d')


# --- GLOBAL DATA ARRAYS ---
library_books: List[Book] = []
members: List[Member] = []
transactions: List[LoanTransaction] = []

# --- CONSTANTS ---
DEFAULT_LOAN_PERIOD = 15  # days
FINE_PER_DAY = 0.5  # dollars per day overdue


# --- INITIAL DATA: 10 BOOKS FOR TESTING ---
def initialize_library():
    """Initialize the library with 10 books and 5 members"""
    initial_books = [
        Book("The Great Gatsby", "Scribner", "F. Scott Fitzgerald", "1925", 
             "978-0743273565", "Fiction-A", 2, 3),
        Book("To Kill a Mockingbird", "Harper Perennial", "Harper Lee", "1960", 
             "978-0061120084", "Fiction-A", 3, 5),
        Book("1984", "Signet Classic", "George Orwell", "1949", 
             "978-0451524935", "Fiction-B", 1, 2),
        Book("Pride and Prejudice", "Penguin Classics", "Jane Austen", "1813", 
             "978-0141439518", "Fiction-C", 2, 1),
        Book("The Catcher in the Rye", "Little, Brown", "J.D. Salinger", "1951", 
             "978-0316769174", "Fiction-A", 1, 4),
        Book("Sapiens", "Harper", "Yuval Noah Harari", "2014", 
             "978-0062316097", "Non-Fiction-A", 2, 2),
        Book("Educated", "Random House", "Tara Westover", "2018", 
             "978-0399590504", "Biography-A", 3, 1),
        Book("The Lord of the Rings", "Mariner Books", "J.R.R. Tolkien", "1954", 
             "978-0618640157", "Fantasy-A", 1, 1),
        Book("Harry Potter and the Sorcerer's Stone", "Scholastic", "J.K. Rowling", "1997", 
             "978-0590353427", "Fantasy-B", 2, 4),
        Book("The Hobbit", "Mariner Books", "J.R.R. Tolkien", "1937", 
             "978-0618968633", "Fantasy-A", 1, 2)
    ]

    for book in initial_books:
        add_book(book)

    # Add some test members
    register_member(Member("Alice", "Johnson", "alice.j@email.com", "555-0101", "Premium"))
    register_member(Member("Bob", "Smith", "bob.smith@email.com", "555-0102", "Standard"))
    register_member(Member("Charlie", "Brown", "charlie.b@email.com", "555-0103", "Student"))
    register_member(Member("Diana", "Prince", "diana.p@email.com", "555-0104", "Standard"))
    register_member(Member("Eve", "Martinez", "eve.m@email.com", "555-0105", "Premium"))

    print("✅ Sirous Library initialized with 10 books and 5 members.")


# --- CORE FUNCTIONS ---

# 1. Add New Book Function
def add_book(book: Book) -> Dict:
    """Add a new book to the library"""
    if not isinstance(book, Book):
        return {"success": False, "message": "Error: Invalid book object."}

    # Generate unique book ID
    book.book_id = f"BK{str(len(library_books) + 1).zfill(4)}"
    
    library_books.append(book)
    
    return {
        "success": True,
        "message": f"✅ Book \"{book.book_name}\" added successfully with ID: {book.book_id}",
        "book_id": book.book_id,
        "location": book.get_full_location()
    }


# 2. Search Book Function (by name, author, or ISBN)
def search_book(search_term: str) -> Dict:
    """Search for books by name, author, ISBN, or book ID"""
    term = search_term.lower()
    
    results = [
        book for book in library_books
        if term in book.book_name.lower() or
           term in book.author.lower() or
           term in book.isbn or
           term in book.book_id.lower()
    ]

    if not results:
        return {"success": False, "message": "No books found matching your search."}

    return {
        "success": True,
        "count": len(results),
        "books": [
            {
                "book_id": book.book_id,
                "book_name": book.book_name,
                "author": book.author,
                "isbn": book.isbn,
                "status": book.status,
                "location": book.get_full_location(),
                "available_date": book.due_date if book.status == "Lent Out" else "Available Now"
            }
            for book in results
        ]
    }


# 3. Get Book Details by ID
def get_book_by_id(book_id: str) -> Dict:
    """Get detailed information about a specific book"""
    book = next((b for b in library_books if b.book_id == book_id), None)
    
    if not book:
        return {"success": False, "message": "Book not found."}

    borrower_name = "N/A"
    if book.borrower_id:
        member_result = get_member_by_id(book.borrower_id)
        if member_result["success"]:
            borrower_name = member_result["member"]["full_name"]

    return {
        "success": True,
        "book": {
            "book_id": book.book_id,
            "book_name": book.book_name,
            "author": book.author,
            "writer": book.writer,
            "publication_year": book.publication_year,
            "isbn": book.isbn,
            "status": book.status,
            "location": book.get_full_location(),
            "borrowed_by": borrower_name,
            "due_date": book.due_date or "N/A"
        }
    }


# 4. Register New Member
def register_member(member: Member) -> Dict:
    """Register a new member to the library"""
    if not isinstance(member, Member):
        return {"success": False, "message": "Error: Invalid member object."}

    # Check for duplicate email
    if any(m.email == member.email for m in members):
        return {"success": False, "message": "Error: Email already registered."}

    # Generate unique member ID
    member.member_id = f"MEM{str(len(members) + 1).zfill(4)}"
    
    members.append(member)
    
    return {
        "success": True,
        "message": f"✅ Member \"{member.full_name}\" registered successfully with ID: {member.member_id}",
        "member_id": member.member_id,
        "membership_type": member.membership_type
    }


# 5. Search Member Function (by name, email, or member ID)
def search_member(search_term: str) -> Dict:
    """Search for members by name, email, member ID, or phone"""
    term = search_term.lower()
    
    results = [
        member for member in members
        if term in member.full_name.lower() or
           term in member.email.lower() or
           term in member.member_id.lower() or
           term in member.phone
    ]

    if not results:
        return {"success": False, "message": "No members found matching your search."}

    return {
        "success": True,
        "count": len(results),
        "members": [
            {
                "member_id": member.member_id,
                "full_name": member.full_name,
                "email": member.email,
                "phone": member.phone,
                "membership_type": member.membership_type,
                "status": member.status,
                "borrowed_books": len(member.borrowed_books),
                "fines": member.fines
            }
            for member in results
        ]
    }


# 6. Get Member Details by ID
def get_member_by_id(member_id: str) -> Dict:
    """Get detailed information about a specific member"""
    member = next((m for m in members if m.member_id == member_id), None)
    
    if not member:
        return {"success": False, "message": "Member not found."}

    return {
        "success": True,
        "member": {
            "member_id": member.member_id,
            "full_name": member.full_name,
            "email": member.email,
            "phone": member.phone,
            "membership_type": member.membership_type,
            "status": member.status,
            "registration_date": member.registration_date,
            "borrowed_books": member.borrowed_books,
            "max_books_allowed": member.get_max_books_allowed(),
            "fines": member.fines
        }
    }


# 7. Loan Book Function
def loan_book(book_id: str, member_id: str, loan_period: int = DEFAULT_LOAN_PERIOD) -> Dict:
    """Loan a book to a member for a specified period"""
    # Validate book
    book = next((b for b in library_books if b.book_id == book_id), None)
    if not book:
        return {"success": False, "message": "Error: Book not found."}

    if book.status != "Available":
        message = f"Error: Book is currently {book.status}."
        if book.status == "Lent Out":
            message += f" Due back on: {book.due_date}"
        return {"success": False, "message": message}

    # Validate member
    member = next((m for m in members if m.member_id == member_id), None)
    if not member:
        return {"success": False, "message": "Error: Member not found."}

    if member.status != "Active":
        return {"success": False, "message": f"Error: Member account is {member.status}."}

    # Check borrowing limit
    if len(member.borrowed_books) >= member.get_max_books_allowed():
        return {
            "success": False,
            "message": f"Error: Member has reached borrowing limit ({member.get_max_books_allowed()} books for {member.membership_type} membership)."
        }

    # Check for unpaid fines
    if member.fines > 10:
        return {
            "success": False,
            "message": f"Error: Member has outstanding fines of ${member.fines:.2f}. Please clear fines before borrowing."
        }

    # Create transaction
    transaction = LoanTransaction(book_id, member_id, loan_period)
    transaction.transaction_id = f"TXN{str(len(transactions) + 1).zfill(5)}"
    transactions.append(transaction)

    # Update book status
    book.status = "Lent Out"
    book.borrower_id = member_id
    book.borrow_date = transaction.borrow_date
    book.due_date = transaction.due_date

    # Update member records
    member.borrowed_books.append(book_id)
    member.borrow_history.append({
        "book_id": book_id,
        "book_name": book.book_name,
        "borrow_date": transaction.borrow_date,
        "due_date": transaction.due_date
    })

    return {
        "success": True,
        "message": f"✅ Book \"{book.book_name}\" successfully loaned to {member.full_name}",
        "transaction_id": transaction.transaction_id,
        "borrow_date": transaction.borrow_date,
        "due_date": transaction.due_date,
        "loan_period": loan_period
    }


# 8. Return Book Function
def return_book(book_id: str) -> Dict:
    """Return a borrowed book to the library"""
    # Find the book
    book = next((b for b in library_books if b.book_id == book_id), None)
    if not book:
        return {"success": False, "message": "Error: Book not found."}

    if book.status != "Lent Out":
        return {"success": False, "message": f"Error: Book is not currently on loan (Status: {book.status})."}

    # Find the active transaction
    transaction = next((t for t in transactions if t.book_id == book_id and t.status == "Active"), None)

    if not transaction:
        return {"success": False, "message": "Error: No active loan transaction found for this book."}

    # Find the member
    member = next((m for m in members if m.member_id == transaction.member_id), None)

    # Calculate if overdue
    today = datetime.now()
    due_date = datetime.strptime(transaction.due_date, '%Y-%m-%d')
    return_date = datetime.now().strftime('%Y-%m-%d')
    fine = 0.0

    if today > due_date:
        days_overdue = (today - due_date).days
        fine = days_overdue * FINE_PER_DAY
        transaction.fine_amount = fine
        transaction.status = "Overdue"
        member.fines += fine
    else:
        transaction.status = "Returned"

    # Update transaction
    transaction.return_date = return_date

    # Update book status
    borrower_name = member.full_name
    book.status = "Available"
    book.borrower_id = None
    book.borrow_date = None
    book.due_date = None

    # Update member's borrowed books
    member.borrowed_books = [book_id_item for book_id_item in member.borrowed_books if book_id_item != book_id]

    return {
        "success": True,
        "message": f"✅ Book \"{book.book_name}\" returned successfully by {borrower_name}",
        "return_date": return_date,
        "was_overdue": fine > 0,
        "fine_amount": fine,
        "transaction_id": transaction.transaction_id
    }


# --- ADDITIONAL USEFUL MODULES ---

# 9. Reserve Book Function
def reserve_book(book_id: str, member_id: str) -> Dict:
    """Reserve a book that is currently lent out"""
    book = next((b for b in library_books if b.book_id == book_id), None)
    if not book:
        return {"success": False, "message": "Error: Book not found."}

    if book.status == "Available":
        return {"success": False, "message": "Book is available. Please proceed to loan it directly."}

    if book.reserved_by:
        return {"success": False, "message": "Book is already reserved by another member."}

    member = next((m for m in members if m.member_id == member_id), None)
    if not member:
        return {"success": False, "message": "Error: Member not found."}

    book.reserved_by = member_id

    return {
        "success": True,
        "message": f"✅ Book \"{book.book_name}\" reserved for {member.full_name}",
        "available_on": book.due_date
    }


# 10. Get Overdue Books
def get_overdue_books() -> Dict:
    """Get all books that are overdue"""
    today = datetime.now()
    
    overdue_books = []
    for book in library_books:
        if book.status == "Lent Out" and book.due_date:
            due_date = datetime.strptime(book.due_date, '%Y-%m-%d')
            if due_date < today:
                overdue_books.append(book)

    overdue_list = []
    for book in overdue_books:
        member = next((m for m in members if m.member_id == book.borrower_id), None)
        due_date = datetime.strptime(book.due_date, '%Y-%m-%d')
        days_overdue = (today - due_date).days
        
        overdue_list.append({
            "book_id": book.book_id,
            "book_name": book.book_name,
            "borrower": member.full_name if member else "Unknown",
            "borrower_id": book.borrower_id,
            "due_date": book.due_date,
            "days_overdue": days_overdue,
            "fine_amount": days_overdue * FINE_PER_DAY
        })

    return {
        "success": True,
        "count": len(overdue_books),
        "overdue_books": overdue_list
    }


# 11. Get Library Statistics
def get_library_stats() -> Dict:
    """Get comprehensive library statistics"""
    total_books = len(library_books)
    available_books = sum(1 for b in library_books if b.status == "Available")
    lent_books = sum(1 for b in library_books if b.status == "Lent Out")
    total_members = len(members)
    active_members = sum(1 for m in members if m.status == "Active")
    total_transactions = len(transactions)
    overdue_count = get_overdue_books()["count"]

    utilization_rate = (lent_books / total_books * 100) if total_books > 0 else 0

    return {
        "library_name": "Sirous Library",
        "books": {
            "total": total_books,
            "available": available_books,
            "lent_out": lent_books,
            "utilization_rate": f"{utilization_rate:.2f}%"
        },
        "members": {
            "total": total_members,
            "active": active_members,
            "suspended": sum(1 for m in members if m.status == "Suspended")
        },
        "transactions": {
            "total": total_transactions,
            "active": sum(1 for t in transactions if t.status == "Active"),
            "overdue": overdue_count
        }
    }


# 12. Pay Fine Function
def pay_fine(member_id: str, amount: float) -> Dict:
    """Process a fine payment from a member"""
    member = next((m for m in members if m.member_id == member_id), None)
    if not member:
        return {"success": False, "message": "Error: Member not found."}

    if member.fines == 0:
        return {"success": False, "message": "Member has no outstanding fines."}

    if amount > member.fines:
        return {"success": False, "message": f"Error: Payment amount exceeds outstanding fines (${member.fines:.2f})."}

    member.fines -= amount

    return {
        "success": True,
        "message": f"✅ Payment of ${amount:.2f} received from {member.full_name}",
        "remaining_fines": member.fines
    }


# --- TESTING SECTION ---

if __name__ == "__main__":
    print("========================================")
    print("   SIROUS LIBRARY MANAGEMENT SYSTEM")
    print("========================================\n")

    # Initialize the library
    initialize_library()

    print("\n--- TEST 1: SEARCH BOOK ---")
    search_result1 = search_book("Tolkien")
    print(f"Found {search_result1['count']} book(s):")
    for book in search_result1['books']:
        print(f"  - {book['book_name']} by {book['author']} [{book['status']}] at {book['location']}")

    print("\n--- TEST 2: SEARCH MEMBER ---")
    member_search = search_member("Alice")
    print(f"Found {member_search['count']} member(s):")
    for m in member_search['members']:
        print(f"  - {m['full_name']} ({m['member_id']}) - {m['membership_type']} - Books: {m['borrowed_books']}")

    print("\n--- TEST 3: LOAN BOOK ---")
    loan_result = loan_book("BK0001", "MEM0001", 15)
    print(loan_result['message'])
    if loan_result['success']:
        print(f"  Due Date: {loan_result['due_date']}")

    print("\n--- TEST 4: CHECK BOOK STATUS AFTER LOAN ---")
    book_status = get_book_by_id("BK0001")
    print(f"Book: {book_status['book']['book_name']}")
    print(f"Status: {book_status['book']['status']}")
    print(f"Borrowed by: {book_status['book']['borrowed_by']}")
    print(f"Due Date: {book_status['book']['due_date']}")

    print("\n--- TEST 5: LOAN ANOTHER BOOK TO SAME MEMBER ---")
    loan_result2 = loan_book("BK0006", "MEM0001", 20)
    print(loan_result2['message'])

    print("\n--- TEST 6: RETURN BOOK ---")
    return_result = return_book("BK0001")
    print(return_result['message'])
    if return_result['was_overdue']:
        print(f"  Fine Amount: ${return_result['fine_amount']:.2f}")

    print("\n--- TEST 7: ADD NEW BOOK ---")
    new_book = Book(
        "Atomic Habits",
        "Avery",
        "James Clear",
        "2018",
        "978-0735211292",
        "Self-Help-A",
        2,
        3
    )
    add_result = add_book(new_book)
    print(add_result['message'])
    print(f"  Location: {add_result['location']}")

    print("\n--- TEST 8: RESERVE A LENT BOOK ---")
    reserve_result = reserve_book("BK0006", "MEM0002")
    print(reserve_result['message'])

    print("\n--- TEST 9: GET LIBRARY STATISTICS ---")
    stats = get_library_stats()
    print(f"📊 {stats['library_name']} Statistics:")
    print(f"  📚 Books: {stats['books']['total']} total, {stats['books']['available']} available, {stats['books']['lent_out']} lent out")
    print(f"  👥 Members: {stats['members']['total']} total, {stats['members']['active']} active")
    print(f"  📝 Transactions: {stats['transactions']['total']} total, {stats['transactions']['active']} active")
    print(f"  📈 Utilization Rate: {stats['books']['utilization_rate']}")

    print("\n--- TEST 10: GET MEMBER DETAILS ---")
    member_details = get_member_by_id("MEM0001")
    print(f"Member: {member_details['member']['full_name']}")
    print(f"Email: {member_details['member']['email']}")
    print(f"Membership: {member_details['member']['membership_type']}")
    print(f"Books Borrowed: {len(member_details['member']['borrowed_books'])}/{member_details['member']['max_books_allowed']}")
    print(f"Fines: ${member_details['member']['fines']:.2f}")

    print("\n========================================")
    print("   ALL TESTS COMPLETED SUCCESSFULLY! ✅")
    print("========================================")
