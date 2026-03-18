# 📚 Book REST API - Complete Guide

## Project Overview
A simple REST API built with Node.js and Express to manage a list of books without a database. All data is stored in memory (lost when server stops).

---

## Step-by-Step Project Setup

### Step 1: Initialize the Project
```bash
npm init -y
```
This creates a `package.json` file with the project metadata and configuration.

### Step 2: Install Express Framework
```bash
npm install express
```
Express is a lightweight web framework for Node.js that makes building REST APIs easy.

### Step 3: Create the Server File
The `server.js` file contains all your API code.

### Step 4: Start the Server
```bash
npm start
```
The server runs on `http://localhost:3000`

---

## 📋 Understanding the Architecture

### In-Memory Storage
```javascript
let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' }
];
```
- Data is stored in a JavaScript array
- Each book has an `id`, `title`, and `author`
- Data is lost when the server stops (no persistence)

### API Routes
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /books | Get all books |
| GET | /books/:id | Get a specific book |
| POST | /books | Create a new book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

---

## 🧪 Testing with Postman

### 1. **GET All Books**
- **Method**: GET
- **URL**: `http://localhost:3000/books`
- **Headers**: None required
- **Response**:
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" },
    { "id": 2, "title": "1984", "author": "George Orwell" },
    { "id": 3, "title": "To Kill a Mockingbird", "author": "Harper Lee" }
  ],
  "count": 3
}
```

### 2. **GET a Specific Book**
- **Method**: GET
- **URL**: `http://localhost:3000/books/1`
- **Response**:
```json
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" }
}
```

### 3. **POST - Create a New Book**
- **Method**: POST
- **URL**: `http://localhost:3000/books`
- **Headers**: `Content-Type: application/json`
- **Body** (JSON):
```json
{
  "title": "Pride and Prejudice",
  "author": "Jane Austen"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": { "id": 4, "title": "Pride and Prejudice", "author": "Jane Austen" }
}
```

### 4. **PUT - Update a Book**
- **Method**: PUT
- **URL**: `http://localhost:3000/books/1`
- **Headers**: `Content-Type: application/json`
- **Body** (JSON) - Update title only:
```json
{
  "title": "The Great Gatsby (Revised Edition)"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby (Revised Edition)",
    "author": "F. Scott Fitzgerald"
  }
}
```

### 5. **DELETE - Remove a Book**
- **Method**: DELETE
- **URL**: `http://localhost:3000/books/2`
- **Response**:
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": { "id": 2, "title": "1984", "author": "George Orwell" }
}
```

---

## 🔍 Deep Dive into Each Operation

### **GET /books (Retrieve All Books)**
```javascript
app.get('/books', (req, res) => {
  res.json({
    success: true,
    message: 'Books retrieved successfully',
    data: books,
    count: books.length
  });
});
```
**What it does**: Returns the entire books array
- Simple route handler with no parameters
- Sends all books as JSON
- Useful for displaying all books in your UI

### **POST /books (Create a New Book)**
```javascript
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Both title and author are required'
    });
  }
  
  const newBook = {
    id: nextId,
    title: title,
    author: author
  };
  
  books.push(newBook);
  nextId++;
  
  res.status(201).json({
    success: true,
    message: 'Book created successfully',
    data: newBook
  });
});
```
**What it does**: Creates and adds a new book
- Validates that both `title` and `author` are provided
- Automatically assigns the next ID
- Returns HTTP 201 (Created) status
- Adds to the books array

### **PUT /books/:id (Update a Book)**
```javascript
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found`
    });
  }
  
  const { title, author } = req.body;
  
  if (title) book.title = title;
  if (author) book.author = author;
  
  res.json({
    success: true,
    message: 'Book updated successfully',
    data: book
  });
});
```
**What it does**: Updates an existing book
- Takes ID from URL parameter
- Finds the book by ID
- Updates only the fields that are provided
- Returns the updated book

### **DELETE /books/:id (Remove a Book)**
```javascript
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);
  
  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found`
    });
  }
  
  const deletedBook = books.splice(bookIndex, 1);
  
  res.json({
    success: true,
    message: 'Book deleted successfully',
    data: deletedBook[0]
  });
});
```
**What it does**: Removes a book from the list
- Finds the book by ID
- Removes it from the array using `splice()`
- Returns the deleted book data for confirmation

---

## 📌 Key Concepts Explained

### **Express Middleware**
```javascript
app.use(express.json());
```
This middleware automatically parses incoming JSON request bodies so you can easily access data via `req.body`.

### **Route Parameters**
```javascript
app.get('/books/:id', (req, res) => {
  const id = req.params.id;
  // ...
});
```
The `:id` part is a placeholder that captures the value from the URL.

### **HTTP Status Codes Used**
- **200 OK**: Successful GET, PUT requests
- **201 Created**: Successful POST request
- **400 Bad Request**: Invalid input (missing required fields)
- **404 Not Found**: Book ID doesn't exist

### **Request and Response**
- **Request Body**: Data sent by client in POST/PUT requests (`req.body`)
- **Response**: Data sent back to client (`res.json()`)

---

## 🚀 How to Run and Test

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Open Postman** (download it free from postman.com)

3. **Test each endpoint** according to the examples above

4. **Watch console output** to see requests being made

---

## 💡 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 3000 already in use | Change PORT to 3001 in server.js |
| Cannot find module 'express' | Run `npm install express` |
| POST request not working | Make sure Content-Type header is `application/json` |
| ID not incrementing correctly | Restart the server (data is in memory) |

---

## 📝 Next Steps to Enhance This API

1. **Add a database** (MongoDB, PostgreSQL)
2. **Add validation** (input sanitization)
3. **Add authentication** (JWT tokens)
4. **Add error handling** middleware
5. **Add logging** (request tracking)
6. **Deploy** to Heroku or AWS
7. **Add CORS** for frontend integration
8. **Add search/filter** capabilities

---

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/)
- [Postman Learning Center](https://learning.postman.com/)
- [REST API Best Practices](https://restfulapi.net/)

---

**Happy Coding! 🎉**
