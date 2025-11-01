const categoryService = require('./category.service');

class CategoryController {
    
    async createCategory(req, res, next) {
        try {
            const { name, description } = req.body;

            if (!name) {
                return res.status(400).json({
                    message: 'Category name is required',
                    success: false,
                    status: 400,
                });
            }

            const newCategory = await categoryService.createCategory(name, description);

            if (!newCategory) {
                return res.status(500).json({
                    message: 'Category creation failed',
                    success: false,
                    status: 500,
                });
            }

            return res.status(201).json({
                message: 'Category created successfully',
                success: true,
                status: 201,
                data: newCategory,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllCategories(req, res, next) {
        try {
            const categories = await categoryService.getAllCategories();

            return res.status(200).json({
                message: 'Categories fetched successfully',
                success: true,
                status: 200,
                data: categories,
            });
        } catch (error) {
            next(error);
        }
    }

    async getCategoryById(req, res, next) {
        try {
            const { id } = req.params;

            const category = await categoryService.getCategoryById(id);

            if (!category) {
                return res.status(404).json({
                    message: 'Category not found',
                    success: false,
                    status: 404,
                });
            }

            return res.status(200).json({
                message: 'Category fetched successfully',
                success: true,
                status: 200,
                data: category,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateCategory(req, res, next) {
        try {
            const { id } = req.params;
            const { name, description } = req.body;

            const updatedCategory = await categoryService.updateCategory(id, { name, description });

            if (!updatedCategory) {
                return res.status(404).json({
                    message: 'Category not found or update failed',
                    success: false,
                    status: 404,
                });
            }

            return res.status(200).json({
                message: 'Category updated successfully',
                success: true,
                status: 200,
                data: updatedCategory,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteCategory(req, res, next) {
        try {
            const { id } = req.params;

            const deletedCategory = await categoryService.deleteCategory(id);

            if (!deletedCategory) {
                return res.status(404).json({
                    message: 'Category not found or deletion failed',
                    success: false,
                    status: 404,
                });
            }

            return res.status(200).json({
                message: 'Category deleted successfully',
                success: true,
                status: 200,
                data: deletedCategory,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CategoryController();
