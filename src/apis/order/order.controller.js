const orderService = require('./order.service');

class OrderController {
    async createOrder(req, res, next) {
        try {
            const userId = req.user._id; // from middleware
            const { items } = req.body;

            if (!items || items.length === 0) {
                return res.status(400).json({
                    message: 'Order must have at least one item',
                    success: false,
                    status: 400,
                });
            }

            const newOrder = await orderService.createOrder(userId, items);
            res.status(201).json({
                message: 'Order created successfully',
                success: true,
                status: 201,
                data: newOrder
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllOrders(req, res, next) {
        try {
            const orders = await orderService.getAllOrders();
            res.status(200).json({
                message: 'Orders fetched successfully',
                success: true,
                status: 200,
                data: orders
            });
        } catch (error) {
            next(error);
        }
    }

    async getUserOrders(req, res, next) {
        try {
            const userId = req.user._id;
            const orders = await orderService.getOrdersByUser(userId);
            res.status(200).json({
                message: 'User orders fetched successfully',
                success: true,
                status: 200,
                data: orders
            });
        } catch (error) {
            next(error);
        }
    }

    async updateOrderStatus(req, res, next) {
        try {
            const { id } = req.params;
            const { status } = req.body;

            const updated = await orderService.updateOrderStatus(id, status);
            if (!updated) {
                return res.status(404).json({
                    message: 'Order not found',
                    success: false,
                    status: 404
                });
            }

            res.status(200).json({
                message: 'Order status updated successfully',
                success: true,
                status: 200,
                data: updated
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteOrder(req, res, next) {
        try {
            const { id } = req.params;
            const deleted = await orderService.deleteOrder(id);

            if (!deleted) {
                return res.status(404).json({
                    message: 'Order not found',
                    success: false,
                    status: 404
                });
            }

            res.status(200).json({
                message: 'Order deleted successfully',
                success: true,
                status: 200,
                data: deleted
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new OrderController();
