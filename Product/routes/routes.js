const express = require('express');
const routes = express.Router();
const { addProduct, getAllProducts, updateProduct, deleteProduct } = require('../controller/controler');
const { authMiddleware } = require('/home/kashif/ecommerce cart with user authentication/Authentication/middleware/auth');

// Add Product
routes.post('/addProduct', authMiddleware, addProduct);

// Get All Products
routes.get('/getProducts', authMiddleware, getAllProducts);


routes.put('/updateProduct/:id', authMiddleware, updateProduct);

// Delete Product 
routes.delete('/deleteProduct/:id', authMiddleware, deleteProduct);

module.exports = routes;
