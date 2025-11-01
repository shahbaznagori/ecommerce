const express = require('express');
const orderController = require('./order.controller');
const authMiddleware = require('../../common/utils/authMiddleware');
const adminOnly = require('../../common/utils/adminOnly');

class OrderRoutes {
    constructor() {
        this.router = express.Router();
    }

    initializeRoutes() {
        this.router.post('/', authMiddleware, orderController.createOrder);

        this.router.get('/', authMiddleware, adminOnly, orderController.getAllOrders);

        this.router.get('/my-orders', authMiddleware, orderController.getUserOrders);

        this.router.put('/:id/status', authMiddleware, adminOnly, orderController.updateOrderStatus);

        this.router.delete('/:id', authMiddleware, orderController.deleteOrder);
    }

    getRoutes() {
        this.initializeRoutes();
        return this.router;
    }
}

module.exports = new OrderRoutes().getRoutes();
