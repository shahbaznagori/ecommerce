const express = require('express');
const Router = express.Router;
const UserRoutes = require('./apis/user/user.route');
const categoryRoutes = require('./apis/category/category.route');
const orderRoutes = require('./apis/order/order.route');
const productRoutes = require('./apis/product/product.route');

class ApiRoute {
    constructor() {
        this.router = Router();
    }
    
    useRoutes() {
        this.router.get('/health', (req, res) => {
            res.status(200).json({ message: "Test route is working" });
        });
        this.router.use('/users', UserRoutes);
        this.router.use('/categories', categoryRoutes);
        this.router.use('/orders', orderRoutes);
        this.router.use('/products', productRoutes);
    }
    
    getRoutes() {
        this.useRoutes();
        return this.router;
    }
}

module.exports = new ApiRoute().getRoutes();

