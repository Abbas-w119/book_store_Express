const express = require("express")
const fs = require("fs")
const app = express()
const Port = 8000

// this is a memory stored in a state on the server ==> violation of rule
// but, right now, we don't have a DB, that's why we have stored here

const books = [
    {id: 1 , title: "Harry Potter" , Author: "Author1"},
    {id: 2 , title: "Lord of the Rings" , Author: "Author2"}
]


function loggerMiddleware(req, res, next) {
    const log = `\n [${Date.now()}] ${req.method} ${req.path}`
    fs.appendFileSync('logs.txt', log, 'utf-8')
    next();
}

function customMiddleware(req,res,next){
    console.log("I am a custom middle-ware")
    next();
}

// Routes

app.get('/books', (req,res) => {
    res.json(books)
})
 
app.delete('/books/:id', customMiddleware, (req,res) => {
    const id = parseInt(req.params.id) 
    if(isNaN(id)){
        return res.status(400).json(`Id must be of type number!`)
    }
    const index = books.findIndex((e) => e.id ===id )

    if(index<0){
        return res.status(400).json({error: "Enter a valid index to delete a book"})
    }
    books.splice(index,1)

    return res.status(200).json({message: "Book deleted!", id})
})


app.get('/books/:id', (req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json(`Id must be of type number!`)
    }
    
    const book = books.find((e)=> e.id === id)

    if(!book){
        return res.status(404)
        .json({error: `Book with id ${id} does not exist`})
    }

    return res.json(book)
})

// global Middlewares
app.use(express.json())
app.use(loggerMiddleware)

app.post('/books', (req, res) => {
    const {title, author} = req.body
    if(!title || title == ""){
        return res.status(400).json({error: "Title is required"})
    }
    if(!author || author == ""){
        return res.status(400).json({error: "Author is required"})
    }

    const id = books.length + 1
    const book = {id, title, author}
    books.push(book)
    return res.status(201).json({message: "Book added successfully!", id})
})


app.listen(Port, ()=>{
    console.log(`App running on port ${Port}`)
})