const Order = require('./order.model');
const Product = require('../product/product.model');
const io = require('../../server'); // path must match where you exported io


class OrderService {
    async createOrder(userId, items) {
        try {
            let totalAmount = 0;
            const orderItems = [];

            for (const item of items) {
                const product = await Product.findById(item.product);
                if (!product) {
                    throw new Error(`Product with ID ${item.product} not found`);
                }

                const price = product.price;
                const quantity = item.quantity || 1;
                totalAmount += price * quantity;

                 product.stock -= item.quantity;
                await product.save();
// io.to(`product_${item.product}`).emit('stockUpdated', {
//   productId: item.product,
//   newStock: product.stock
// });


                orderItems.push({
                    product: product._id,
                    quantity,
                    price
                });
            }

            const newOrder = new Order({
                user: userId,
                items: orderItems,
                totalAmount
            });

            await newOrder.save();

            return newOrder;
        } catch (error) {
            throw new Error('Failed to create order: ' + error.message);
        }
    }

    async getAllOrders() {
        try {
            return await Order.find()
                .populate('user', 'name email')
                .populate('items.product', 'name price');
        } catch (error) {
            throw new Error('Failed to fetch orders: ' + error.message);
        }
    }

    async getOrdersByUser(userId) {
        try {
            return await Order.find({ user: userId })
                .populate('items.product', 'name price');
        } catch (error) {
            throw new Error('Failed to fetch user orders: ' + error.message);
        }
    }

    async updateOrderStatus(orderId, status) {
        try {
            const updatedOrder = await Order.findByIdAndUpdate(
                orderId,
                { status },
                { new: true }
            );
            return updatedOrder;
        } catch (error) {
            throw new Error('Failed to update order status: ' + error.message);
        }
    }

    async deleteOrder(orderId) {
        try {
            const deleted = await Order.findByIdAndDelete(orderId);
            return deleted;
        } catch (error) {
            throw new Error('Failed to delete order: ' + error.message);
        }
    }
}

module.exports = new OrderService();
