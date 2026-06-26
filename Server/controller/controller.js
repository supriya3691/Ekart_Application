const ekartSchema = require('../model/schema')
// const {params} = require('../routers/ekartRouters')



// //!add products

exports.addproduct = async (req, res) => {
    try {
        let payload = await ekartSchema.create(req.body)
        res.status(200)
            .json({
                success: true,
                message: "product is added",
                payload
            })
    } catch (error) {
        res.status(500)
            .json({
                success: false,
                message: "product is not added",
                error: error.message
            })
    }
}

exports.getAllProducts = async (req, res) => {
    try {
        let payload = await ekartSchema.find({});
        res.status(200)
            .json({
                success: true,
                message: "product is displayed",
                payload
            })
    } catch (error) {
        res.status(500)
            .json({
                success: false,
                message: "product is not displayed",
                error: error.message
            })
    }
}

//!find data by id(get particular data)
exports.getSingleProduct = async (req, res) => {
    try {
        let payload = await ekartSchema.findById(req.params.id)
        res.status(200)
            .json({
                success: true,
                message: "product is displayed by id",
                payload
            })
    } catch (error) {
        res.status(500)
            .json({
                success: false,
                message: "product is not displayed by id",
                error: error.message
            })
    }
}

//! fetch by title
exports.getProductByTitle = async (req, res) =>{
    try{
        let payload = await ekartSchema.find({
            name: {
                $regex: req.params.name,
                $options: "i" //? i indicates case insensitive
            }
        });
        res.status(200).json({
            success:true,
            message:"matching data is fetched",
            payload,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:"product is not matching",
            error:error.message,
        })
    }
}





//!Delete the product by id
exports.deletOneProduct = async (req, res) => {
    try {
        let payload = await ekartSchema.findByIdAndDelete(req.params.id)
        res.status(200)
            .json({
                success: true,
                message: "product is deleted",
                payload
            })
    } catch (error) {
        res.status(500)
            .json({
                success: false,
                message: "product is not deleted",
                error: error.message
            })
    }
}


// const Ekart = require("../models/ekartModel");