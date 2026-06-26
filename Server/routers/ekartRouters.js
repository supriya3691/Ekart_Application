// const express = require('express')
// express.Router()

// const productObj = require('../controller/controller')
// let {addproducts} = productObj

const {Router} = require('express')
const {addproduct, getAllProducts, getSingleProduct, getProductByTitle, deletOneProduct}= require('../controller/controller')

const ekartRouter = Router()

ekartRouter.post('/ekart', addproduct)
ekartRouter.get('/ekart', getAllProducts)
ekartRouter.get('/ekart/:id', getSingleProduct)
ekartRouter.get('/ekart/name/:name', getProductByTitle )
ekartRouter.delete('/ekart/:id', deletOneProduct)



module.exports = ekartRouter