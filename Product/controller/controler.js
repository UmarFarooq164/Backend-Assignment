const { Products } = require('../model/product');

// Add Product
async function addProduct(req, res) {
    try {
        const body = req.body;

       
        const product = new Products(body);
        const savedProduct = await product.save();

        return res.status(201).json({
            message: "Product added successfully",
            data: savedProduct
        });

    } catch (error) {
        console.log('product not added error', error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

// Get All Products
async function getAllProducts(req, res) {
    try {
    
        const findProducts = await Products.find({});

        if (!findProducts || findProducts.length === 0) {
            return res.status(404).json({
                message: "No products found"
            });
        }

        return res.status(200).json({
            message: "Products found successfully",
            data: findProducts
        });

    } catch (error) {
        console.log('internal server error', error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

// Update Product
async function updateProduct(req, res) {
    try {
        const { id } = req.params;
        const body = req.body;

        const updatedProduct = await Products.findByIdAndUpdate(
            id,
            body,
            { new: true } 
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({
            message: "Product updated successfully",
            data: updatedProduct
        });

    } catch (error) {
        console.log("error", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

// Delete Product
async function deleteProduct(req, res) {
    try {
        const { id } = req.params;

        const deleted = await Products.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({
            message: "Product deleted successfully",
            data: deleted
        });

    } catch (error) {
        console.log("error", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = {
    addProduct,
    getAllProducts,
    updateProduct,
    deleteProduct,
};
