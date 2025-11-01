const Product = require('./product.model');

class ProductService {
    async createProduct(productData) {
        try {
            const product = new Product(productData);
            await product.save();
            return product;
        } catch (error) {
            throw new Error('Failed to create product: ' + error.message);
        }
    }

    async getAllProducts() {
        try {
            const products = await Product.find().populate('category');
            return products;
        } catch (error) {
            throw new Error('Failed to fetch products: ' + error.message);
        }
    }

    async getProductById(id) {
        try {
            const product = await Product.findById(id).populate('category');
            return product;
        } catch (error) {
            throw new Error('Failed to fetch product: ' + error.message);
        }
    }

    async updateProduct(id, updateData) {
        try {
            const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });
            return updatedProduct;
        } catch (error) {
            throw new Error('Failed to update product: ' + error.message);
        }
    }

    async deleteProduct(id) {
        try {
            const deletedProduct = await Product.findByIdAndDelete(id);
            return deletedProduct;
        } catch (error) {
            throw new Error('Failed to delete product: ' + error.message);
        }
    }
}

module.exports = new ProductService();
