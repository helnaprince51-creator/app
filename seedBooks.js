// seedBooks.js
const mongoose = require("mongoose");
require("dotenv").config();
const Book = require("./models/Book");

const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", publicationYear: 1925, genre: "Classic", isbn: "9780743273565", available: true, image: "https://covers.openlibrary.org/b/isbn/9780743273565-M.jpg" },
  { title: "1984", author: "George Orwell", publicationYear: 1949, genre: "Dystopian", isbn: "9780451524935", available: true, image: "https://covers.openlibrary.org/b/isbn/9780451524935-M.jpg" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", publicationYear: 1960, genre: "Classic", isbn: "9780060935467", available: true, image: "https://covers.openlibrary.org/b/isbn/9780060935467-M.jpg" },
  { title: "Pride and Prejudice", author: "Jane Austen", publicationYear: 1813, genre: "Romance", isbn: "9780141439518", available: true, image: "https://covers.openlibrary.org/b/isbn/9780141439518-M.jpg" },
  { title: "Moby Dick", author: "Herman Melville", publicationYear: 1851, genre: "Adventure", isbn: "9781503280786", available: true, image: "https://covers.openlibrary.org/b/isbn/9781503280786-M.jpg" },
  { title: "Hamlet", author: "William Shakespeare", publicationYear: 1603, genre: "Tragedy", isbn: "9780521618748", available: true, image: "https://covers.openlibrary.org/b/isbn/9780521618748-M.jpg" },
  { title: "War and Peace", author: "Leo Tolstoy", publicationYear: 1869, genre: "Historical", isbn: "9780199232765", available: true, image: "https://covers.openlibrary.org/b/isbn/9780199232765-M.jpg" },
  { title: "The Odyssey", author: "Homer", publicationYear: -700, genre: "Epic", isbn: "9780140268867", available: true, image: "https://covers.openlibrary.org/b/isbn/9780140268867-M.jpg" },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", publicationYear: 1951, genre: "Classic", isbn: "9780316769488", available: true, image: "https://covers.openlibrary.org/b/isbn/9780316769488-M.jpg" },
  { title: "Brave New World", author: "Aldous Huxley", publicationYear: 1932, genre: "Dystopian", isbn: "9780060850524", available: true, image: "https://covers.openlibrary.org/b/isbn/9780060850524-M.jpg" },
  { title: "Jane Eyre", author: "Charlotte Bronte", publicationYear: 1847, genre: "Romance", isbn: "9780142437209", available: true, image: "https://covers.openlibrary.org/b/isbn/9780142437209-M.jpg" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", publicationYear: 1937, genre: "Fantasy", isbn: "9780547928227", available: true, image: "https://covers.openlibrary.org/b/isbn/9780547928227-M.jpg" },
  { title: "Fahrenheit 451", author: "Ray Bradbury", publicationYear: 1953, genre: "Dystopian", isbn: "9781451673319", available: true, image: "https://covers.openlibrary.org/b/isbn/9781451673319-M.jpg" },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", publicationYear: 1954, genre: "Fantasy", isbn: "9780544003415", available: true, image: "https://covers.openlibrary.org/b/isbn/9780544003415-M.jpg" },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", publicationYear: 1866, genre: "Psychological", isbn: "9780143058144", available: true, image: "https://covers.openlibrary.org/b/isbn/9780143058144-M.jpg" },
  { title: "Anna Karenina", author: "Leo Tolstoy", publicationYear: 1877, genre: "Romance", isbn: "9780143035008", available: true, image: "https://covers.openlibrary.org/b/isbn/9780143035008-M.jpg" },
  { title: "The Divine Comedy", author: "Dante Alighieri", publicationYear: 1320, genre: "Epic", isbn: "9780140448955", available: true, image: "https://covers.openlibrary.org/b/isbn/9780140448955-M.jpg" },
  { title: "Les Misérables", author: "Victor Hugo", publicationYear: 1862, genre: "Historical", isbn: "9780451419439", available: true, image: "https://covers.openlibrary.org/b/isbn/9780451419439-M.jpg" },
  { title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", publicationYear: 1880, genre: "Philosophical", isbn: "9780374528379", available: true, image: "https://covers.openlibrary.org/b/isbn/9780374528379-M.jpg" },
  { title: "Dracula", author: "Bram Stoker", publicationYear: 1897, genre: "Horror", isbn: "9780486411095", available: true, image: "https://covers.openlibrary.org/b/isbn/9780486411095-M.jpg" }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected, seeding books...");
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log("Books seeded successfully!");
    process.exit();
  })
  .catch(err => console.error(err));
