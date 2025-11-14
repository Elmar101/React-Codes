const express = require("express");

const app = express();

app.use(express.json());

let currentUser = {
  name: "Sarah Waters",
  age: 55,
  country: "United Kingdom",
  books: ["Fingersmith", "The Night Watch"],
};

let users = [ 
  { 
    id: 1,
    name: "Sarah Waters",
    age: 55,
    country: "United Kingdom",
    books: ["Fingersmith", "The Night Watch"],
  },
  {
    id: 2,
    name: "Haruki Murakami",
    age: 71,
    country: "Japan",
    books: ["Norwegian Wood", "Kafka on the Shore"],
  },
  {
    id: 3,
    name: "Chimamanda Ngozi Adichie",
    age: 43,
    country: "Nigeria",
    books: ["Half of a Yellow Sun", "Americanah"],
  },
];

let books = [
  {
    id: 1,
    name: "To Kill a Mockingbird",
    pages: 281,
    title: "Harper Lee",
    price: 12.99,
  },
  {
    id: 2,
    name: "The Catcher in the Rye",
    pages: 224,
    title: "J.D. Salinger",
    price: 9.99,
  },
  {
    id: 3,
    name: "The Little Prince",
    pages: 85,
    title: "Antoine de Saint-Exupéry",
    price: 7.99,
  },
];

// CURRENT USER
app.get("/current-user", (req, res) => res.json(currentUser));

// GET USER BY ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id); // string → number

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// GET ALL USERS
app.get("/users", (req, res) => res.json(users));

// EDIT USER BY ID
app.post("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { user: editedUser } = req.body;

  let userExists = false;

  users = users.map((user) => {
    if (user.id === id) {
      userExists = true;
      // id-nin itməməsi üçün onu yenidən əlavə edirik
      return { ...editedUser, id };
    }
    return user;
  });

  if (!userExists) {
    return res.status(404).json({ message: "User not found" });
  }

  const updatedUser = users.find((user) => user.id === id);
  res.json(updatedUser);
});

// GET ALL BOOKS
app.get("/books", (req, res) => res.json(books));

// GET BOOK BY ID
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = books.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
});

let SERVER_PORT = 9090;
app.listen(SERVER_PORT, () =>
  console.log(`Server is listening on port: ${SERVER_PORT}`)
);
