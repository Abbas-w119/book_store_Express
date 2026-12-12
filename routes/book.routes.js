const express = require("express")

const router = express.Router()

const {BOOKS} = require("../DB/books")

router.get('/', (req,res) => {
    res.json(BOOKS)
})


router.delete('/:id', (req,res) => {
    const id = parseInt(req.params.id) 
    if(isNaN(id)){
        return res.status(400).json(`Id must be of type number!`)
    }
    const index = BOOKS.findIndex((e) => e.id ===id )

    if(index<0){
        return res.status(400).json({error: "Enter a valid index to delete a book"})
    }
    BOOKS.splice(index,1)

    return res.status(200).json({message: "Book deleted!", id})
})



router.get('/:id', (req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json(`Id must be of type number!`)
    }
    
    const book = BOOKS.find((e)=> e.id === id)

    if(!book){
        return res.status(404)
        .json({error: `Book with id ${id} does not exist`})
    }

    return res.json(book)
})



router.use(express.json())

router.post('/', (req, res) => {
    const {title, author} = req.body
    if(!title || title == ""){
        return res.status(400).json({error: "Title is required"})
    }
    if(!author || author == ""){
        return res.status(400).json({error: "Author is required"})
    }

    const id = BOOKS.length + 1
    const book = {id, title, author}
    BOOKS.push(book)
    return res.status(201).json({message: "Book added successfully!", id})
})


module.exports = router