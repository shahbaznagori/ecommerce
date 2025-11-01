const express = require('express');
const CategoryController = require('./category.controller');
const authMiddleware = require('../../common/utils/authMiddleware');
const adminOnly = require('../../common/utils/adminOnly');

class CategoryRoutes {
    constructor() {
        this.router = express.Router();
    }

    initializeRoutes() {
        this.router.post('/', authMiddleware, adminOnly, CategoryController.createCategory);

        this.router.get('/', CategoryController.getAllCategories);

        this.router.get('/:id', CategoryController.getCategoryById);

        this.router.put('/:id', authMiddleware, adminOnly, CategoryController.updateCategory);

        this.router.delete('/:id', authMiddleware, adminOnly, CategoryController.deleteCategory);

        this.router.get('/test', (req, res) => {
            res.status(200).json({ message: 'Category route is working' });
        });
    }

    getRoutes() {
        this.initializeRoutes();
        return this.router;
    }
}

module.exports = new CategoryRoutes().getRoutes();
