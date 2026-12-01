Lab 8 – Node.js and Express

Mark Ezzat
24P0076
For this lab, I used Node.js and Express to build a simple API that displays book information.
==How to run
Open the project folder in a terminal and install the dependencies:
npm install
Then start the server:
node app.js
The server runs on port 5000.
API routes
Get all books
GET http://localhost:5000/books
Returns the list of books:
[
  {"id": 1, "title": "book 1", "author": "author 1"},
  {"id": 2, "title": "book 2", "author": "author 2"}
]
Get a book by ID
GET http://localhost:5000/books/1
This route is meant to return the book with the given ID. For book 1, the expected response is:
{"id": 1, "title": "book 1", "author": "author 1"}
