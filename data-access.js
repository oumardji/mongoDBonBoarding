const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;
let booksCollection;

async function connectToDatabase() {
    const url = 'mongodb://localhost:27017';
    const client = new MongoClient(url);
    await client.connect();
    console.log("Connected to MongoDB");
    booksCollection = client.db('booksdb').collection('books');
    await seedDatabase(); // Seed the database with initial data
    return booksCollection;
}

async function seedDatabase() {
  const count = await booksCollection.countDocuments();
  if (count > 0) return;
  console.log("Empty collection, seeding database...");
  const initialBooks = [
    { isbn: '9780618640157', title: 'The Lord of the Rings', price: 25.50 },
    { isbn: '9780140447934', title: 'War and Peace', price: 15.99 },
    { isbn: '9781501169717', title: 'The Joy of Cooking', price: 12.75 }
  ];
  await booksCollection.insertMany(initialBooks);
  console.log('Initial data seeded.');
  return;
}


let books = {}; 
 
books[100] = { "isbn": "100", "title": "Jaws", "price": 14.95 } 

async function findBook(isbn) {
  if (!booksCollection) throw new Error('Database not connected');
  return await booksCollection.findOne({ isbn: isbn });
}

function updateBook(isbn, book) {
  if (!books[isbn]) {
    return { error: 'Book not found' };
  }
  books[isbn] = book;
  return { success: true };
}

async function findAllBooks() {
    const books = await booksCollection.find().toArray();
    return books;
}

function insertBook(book) {
  if (!book || !book.isbn) return false;
  books[book.isbn] = book;
  return true;
}

function deleteBook(isbn) {
  if (!books[isbn]) {
    return { error: 'Book not found' };
  }
  delete books[isbn];
  return { success: true };
}

module.exports = { findBook, updateBook, findAllBooks, insertBook, deleteBook, connectToDatabase };