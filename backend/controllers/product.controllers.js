import { Product } from "../models/product.model.js";

// Add a new product
async function addNewProduct(req, res) {
    try {

        const product = await Product.create(req.body)

        return res.json({
            success: true,
            msg: "Saved product successfully",
            data: product
        })

    } catch (error) {
        return res.json({
            success: false,
            msg: error
        })
    }

}

// Get all products
async function getAllProducts(req, res) {
    try {

        const products = await Product.find()
        return res.json(products)

    } catch (error) {
        return res.json({
            success: false,
            msg: error
        })
    }

}

// delete a product
async function deleteProduct(req,res) {
    try {
        const id = req.params.id
        const product = await Product.delete(id)
        return res.json({
            success:true,
            msg:"Product deleted successfully"
        })
        
    } catch (error) {
         return res.json({
            success: false,
            msg: error
        })
    }
}