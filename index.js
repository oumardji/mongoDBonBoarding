const express = require('express');
const dataAccess = require('./data-access');

const app = express();
app.use(express.json());

app.get('/books/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = dataAccess.findBook(isbn);
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

app.put('/books/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = req.body;
    if (typeof isbn === 'undefined' || typeof book === 'undefined') {
        return res.status(500).json({ error: 'ISBN or request body is undefined' });
    }
    const result = dataAccess.updateBook(isbn, book);
    if (result && result.error) {
        return res.status(404).json({ error: result.error });
    }
    res.json({ message: 'Book updated', book });
});

app.get('/books', async(req, res) => {
    // Return all book objects in JSON format
    try{
         const books = await dataAccess.findAllBooks();
          res.json(books);
    }catch(error){
        res.status(500).json({error:"Internal Server error"});
    }
   
   
});

app.post('/books', (req, res) => {
    const book = req.body;
    if (!book || !book.isbn) {
        return res.status(400).json({ error: 'Book data or ISBN missing' });
    }
    const success = dataAccess.insertBook(book);
    if (success) {
        res.status(201).json({ message: 'Book added', book });
    } else {
        res.status(500).json({ error: 'Failed to add book' });
    }
});

app.delete('/books/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    if (typeof isbn === 'undefined') {
        return res.status(400).json({ error: 'ISBN is undefined' });
    }
    const result = dataAccess.deleteBook(isbn);
    if (result && result.error) {
        return res.status(404).json({ error: result.error });
    }
    res.json({ message: 'Book deleted', isbn });
});

const port = 3000;


dataAccess.connectToDatabase().then(() => {
    app.listen(port, () => {
        console.log(`Server starting on port: ${port}`);
    });
}).catch(err => {
    console.error("Failed to start server:", err);
    process.exit(1);
});



