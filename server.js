// Import Express framework
const express = require('express');

// Create an instance of Express application
const app = express();

// Port where the server will listen
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory array to store books (no database)
// Each book object contains: id, title, author
let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' }
];

// Variable to track the next book ID
let nextId = 4;

/*
 * ========================================
 * GET /books - Retrieve all books
 * ========================================
 * Returns: Array of all book objects
 */
app.get('/books', (req, res) => {
  // Send the books array as JSON response
  res.json({
    success: true,
    message: 'Books retrieved successfully',
    data: books,
    count: books.length
  });
});

/*
 * ========================================
 * GET /books/:id - Retrieve a specific book by ID
 * ========================================
 * Parameter: id (book ID from URL)
 * Returns: Single book object or error message
 */
app.get('/books/:id', (req, res) => {
  // Parse ID from URL parameters and convert to number
  const id = parseInt(req.params.id);
  
  // Search for book with matching ID
  const book = books.find(b => b.id === id);
  
  // If book not found, send 404 error
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found`
    });
  }
  
  // Book found, send it back
  res.json({
    success: true,
    message: 'Book retrieved successfully',
    data: book
  });
});

/*
 * ========================================
 * POST /books - Create a new book
 * ========================================
 * Request Body: { title: string, author: string }
 * Returns: Newly created book object with assigned ID
 */
app.post('/books', (req, res) => {
  // Extract title and author from request body
  const { title, author } = req.body;
  
  // Validate required fields
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Both title and author are required'
    });
  }
  
  // Create new book object with auto-incremented ID
  const newBook = {
    id: nextId,
    title: title,
    author: author
  };
  
  // Add the new book to the array
  books.push(newBook);
  
  // Increment ID for next book
  nextId++;
  
  // Send created book back with 201 Created status
  res.status(201).json({
    success: true,
    message: 'Book created successfully',
    data: newBook
  });
});

/*
 * ========================================
 * PUT /books/:id - Update an existing book
 * ========================================
 * Parameter: id (book ID from URL)
 * Request Body: { title?: string, author?: string }
 * Returns: Updated book object or error message
 */
app.put('/books/:id', (req, res) => {
  // Parse ID from URL parameters
  const id = parseInt(req.params.id);
  
  // Search for book with matching ID
  const book = books.find(b => b.id === id);
  
  // If book not found, send 404 error
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found`
    });
  }
  
  // Extract fields from request body
  const { title, author } = req.body;
  
  // Update book fields if provided in request
  if (title) {
    book.title = title;
  }
  if (author) {
    book.author = author;
  }
  
  // Send updated book back
  res.json({
    success: true,
    message: 'Book updated successfully',
    data: book
  });
});

/*
 * ========================================
 * DELETE /books/:id - Delete a book
 * ========================================
 * Parameter: id (book ID from URL)
 * Returns: Success message or error
 */
app.delete('/books/:id', (req, res) => {
  // Parse ID from URL parameters
  const id = parseInt(req.params.id);
  
  // Find the index of the book in the array
  const bookIndex = books.findIndex(b => b.id === id);
  
  // If book not found, send 404 error
  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found`
    });
  }
  
  // Remove the book from array using splice
  const deletedBook = books.splice(bookIndex, 1);
  
  // Send confirmation with deleted book data
  res.json({
    success: true,
    message: 'Book deleted successfully',
    data: deletedBook[0]
  });
});

/*
 * ========================================
 * Root path handler
 * ========================================
 * A simple welcome message for the API
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Book REST API',
    description: 'A simple API to manage books',
    endpoints: {
      'GET /books': 'Get all books',
      'GET /books/:id': 'Get a specific book by ID',
      'POST /books': 'Create a new book (requires title and author)',
      'PUT /books/:id': 'Update a book (provide title and/or author)',
      'DELETE /books/:id': 'Delete a book by ID'
    }
  });
});

// Start the Express server and listen on the specified PORT
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║     📚 BOOK REST API SERVER 📚      ║
  ╠══════════════════════════════════════╣
  ║  Server is running on port ${PORT}          ║
  ║  URL: http://localhost:${PORT}         ║
  ║                                      ║
  ║  Available Endpoints:                ║
  ║  • GET    /books                    ║
  ║  • GET    /books/:id                ║
  ║  • POST   /books                    ║
  ║  • PUT    /books/:id                ║
  ║  • DELETE /books/:id                ║
  ║                                      ║
  ║  Press Ctrl+C to stop server         ║
  ╚══════════════════════════════════════╝
  `);
});
