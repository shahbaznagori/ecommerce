const express = require('express');
const ProductController = require('./product.controller');
const authMiddleware = require('../../common/utils/authMiddleware');
const adminOnly = require('../../common/utils/adminOnly');

class ProductRoutes {
    constructor() {
        this.router = express.Router();
    }

    initializeRoutes() {
        this.router.post('/', authMiddleware, adminOnly, ProductController.createProduct);

        this.router.get('/', ProductController.getAllProducts);

        this.router.get('/:id', ProductController.getProductById);

        this.router.put('/:id', authMiddleware, adminOnly, ProductController.updateProduct);

        this.router.delete('/:id', authMiddleware, adminOnly, ProductController.deleteProduct);

        this.router.get('/test', (req, res) => {
            res.status(200).json({ message: 'Product route is working' });
        });
    }

    getRoutes() {
        this.initializeRoutes();
        return this.router;
    }
}

module.exports = new ProductRoutes().getRoutes();
