// 1. Import Express and initialize the app
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to automatically parse incoming JSON data
app.use(express.json());

// 2. MOCK DATA (Simulating a database)
const books = [
    { id: 1, title: 'The Pragmatic Programmer', genre: 'Technology' },
    { id: 2, title: 'Clean Code', genre: 'Technology' },
    { id: 3, title: 'Dune', genre: 'Science Fiction' }
];

const authors = [
    { id: 1, name: 'Andrew Hunt', specialty: 'Software Engineering' },
    { id: 2, name: 'Robert C. Martin', specialty: 'Software Engineering' },
    { id: 3, name: 'Frank Herbert', specialty: 'Science Fiction' }
];

// 3. BOOK ROUTES (Using express.Router for modularity)
const booksRouter = express.Router();

// GET all books (Route: /books)
booksRouter.get('/', (req, res) => {
    res.json(books); // Automatically sets Content-Type to application/json
});

// GET a single book by ID (Route: /books/:id)
booksRouter.get('/:id', (req, res) => {
    // Extract the dynamic ID from the URL parameters
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
});

// 4. AUTHOR ROUTES
const authorsRouter = express.Router();

// GET all authors (Route: /authors)
authorsRouter.get('/', (req, res) => {
    res.json(authors);
});

// GET a single author by ID (Route: /authors/:id)
authorsRouter.get('/:id', (req, res) => {
    const authorId = parseInt(req.params.id);
    const author = authors.find(a => a.id === authorId);

    if (!author) {
        return res.status(404).json({ error: 'Author not found' });
    }
    res.json(author);
});

// 5. MOUNT ROUTERS
// This tells Express to use the routers we defined above for specific base URLs
app.use('/books', booksRouter);
app.use('/authors', authorsRouter);

// Base route for the root of the API
app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Bookstore API!</h1><p>Try visiting <b>/books</b> or <b>/authors</b>.</p>');
});

// 6. START SERVER
app.listen(PORT, () => {
    console.log(`Server is running live on http://localhost:${PORT}`);
});