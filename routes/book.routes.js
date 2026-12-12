const express = require("express")

const router = express.Router()

const controller = require("../controllers/book.controller")


// Routes

router.get('/',controller.getAllBooks)

router.delete('/:id', controller.deleteBook)

router.get('/:id', controller.getBookById)

router.use(express.json())
router.post('/', controller.createBook)


module.exports = router