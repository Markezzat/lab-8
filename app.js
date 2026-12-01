const express = require('express');
const books =[
   { id: 1, title: 'book 1', author: 'author 1' },
    {id: 2,tittle:  'book 2 ' , author: ' author 2 '} 
];
const app = express();
app.use(express.json());

app.get('/books',(req,res)=>{
    res.json(books);

});

app.get('/books/:id',(req,res)=>{

const index = books.findIndex(b=> b.id == req.params.id);
const book = books[index];
res.json(book);
});
app.listen(5000,()=>{
    console.log("server running on the port 5000")
});