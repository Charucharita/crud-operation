const express = require('express')
const mongoose = require('mongoose')
const Product = require('./models/product.model.js')
const productRoute = require('./routes/product.routes.js')

const app = express()
const port = 3000
app.use(express.json())
app.use(express.urlencoded({extended:false}))


app.use("/api/products",productRoute)

app.get("/", (req, res) => {
    res.send("hello world! welcome to my world")
})


mongoose.connect("mongodb+srv://charucharitamp_db_user:charu123@cluster0.hm4zmec.mongodb.net/?appName=Cluster0")
    .then(() => {
        console.log("connected to database.")
        app.listen(port, () => {
            console.log(`App listening on port http://localhost/${port}`)
        })
    }).catch((error) => {
        console.log("connection failed" + error)
    })

