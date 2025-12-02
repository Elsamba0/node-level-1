const express = require("express");
const app = express()
const Port = 3000

app.get('/', (req, res) => {
    res.sendFile("./views/home.html", {root: __dirname})
})

app.listen(Port, () => {
    console.log(`Server Start in port ${Port} http://localhost:${Port}`)
})