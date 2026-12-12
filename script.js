const express = require('express')
const fs = require("fs")
const app = express()
const bookRoute = require("./routes/book.routes")

const Port = 8000


app.use("/books",  bookRoute)

app.listen(Port, ()=>{
    console.log(`App running on port ${Port}`)
})