const Category = require("./category.model");

class CategoryService {
  async createCategory(name, description) {
    try {
      const existingCategory = await Category.findOne({ name });
      if (existingCategory) {
        throw new Error("Category already exists");
      }

      const category = new Category({ name, description });
      const savedCategory = await category.save();
      return savedCategory;
    } catch (error) {
      throw error;
    }
  }

  async getAllCategories() {
    try {
      const categories = await Category.find();
      return categories;
    } catch (error) {
      throw error;
    }
  }

  async getCategoryById(id) {
    try {
      const category = await Category.findById(id);
      if (!category) throw new Error("Category not found");
      return category;
    } catch (error) {
      throw error;
    }
  }

  async updateCategory(id, updateData) {
    try {
      const category = await Category.findByIdAndUpdate(id, updateData, {
        new: true
      });
      if (!category) throw new Error("Category not found");
      return category;
    } catch (error) {
      throw error;
    }
  }

  async deleteCategory(id) {
    try {
      const category = await Category.findByIdAndDelete(id);
      if (!category) throw new Error("Category not found");
      return category;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new CategoryService();
