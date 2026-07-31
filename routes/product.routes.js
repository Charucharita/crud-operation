const express = require('express')
const Router = express.Router()
const Product = require('../models/product.model.js')
const {getProducts,createProducts,updateProducts,deleteProducts} = require('../controllers/product.controller.js')

Router.get("/",getProducts)

Router.post("/",createProducts)

Router.put("/:id",updateProducts)

Router.delete("/:id",deleteProducts)

module.exports = Router