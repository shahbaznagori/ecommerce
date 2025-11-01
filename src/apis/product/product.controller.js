const productService = require('./product.service');

class ProductController {
    async createProduct(req, res, next) {
        try {
            const newProduct = await productService.createProduct(req.body);
            res.status(201).json({
                message: 'Product created successfully',
                success: true,
                status: 201,
                data: newProduct
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllProducts(req, res, next) {
        try {
            const products = await productService.getAllProducts();
            res.status(200).json({
                message: 'Products fetched successfully',
                success: true,
                status: 200,
                data: products
            });
        } catch (error) {
            next(error);
        }
    }

    async getProductById(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);
            if (!product) {
                return res.status(404).json({
                    message: 'Product not found',
                    success: false,
                    status: 404
                });
            }

            res.status(200).json({
                message: 'Product fetched successfully',
                success: true,
                status: 200,
                data: product
            });
        } catch (error) {
            next(error);
        }
    }

    async updateProduct(req, res, next) {
        try {
            const updatedProduct = await productService.updateProduct(req.params.id, req.body);
            if (!updatedProduct) {
                return res.status(404).json({
                    message: 'Product not found',
                    success: false,
                    status: 404
                });
            }

            res.status(200).json({
                message: 'Product updated successfully',
                success: true,
                status: 200,
                data: updatedProduct
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteProduct(req, res, next) {
        try {
            const deletedProduct = await productService.deleteProduct(req.params.id);
            if (!deletedProduct) {
                return res.status(404).json({
                    message: 'Product not found',
                    success: false,
                    status: 404
                });
            }

            res.status(200).json({
                message: 'Product deleted successfully',
                success: true,
                status: 200,
                data: deletedProduct
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ProductController();
