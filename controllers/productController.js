const Product = require('../models/product')

const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body

        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock
        })

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: product
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { addProduct }