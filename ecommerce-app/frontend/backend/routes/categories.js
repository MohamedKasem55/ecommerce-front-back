const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

router.get('/', async (req, res) => {
  try {
    const categories = await Category.getActiveCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories', error: error.message });
  }
});

router.get('/with-counts', async (req, res) => {
  try {
    const categories = await Category.getCategoriesWithProductCount();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories with counts', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching category', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, description, image, parentCategory, sortOrder } = req.body;
    
    const category = new Category({
      title,
      description,
      image,
      parentCategory: parentCategory || null,
      sortOrder: sortOrder || 0
    });
    
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Category slug already exists' });
    }
    res.status(500).json({ message: 'Error creating category', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { title, description, image, parentCategory, sortOrder, isActive } = req.body;
    
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        image,
        parentCategory: parentCategory || null,
        sortOrder: sortOrder !== undefined ? sortOrder : 0,
        isActive: isActive !== undefined ? isActive : true
      },
      { new: true, runValidators: true }
    );
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    res.json(category);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Error updating category', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    const childCategories = await Category.find({ parentCategory: req.params.id });
    if (childCategories.length > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete category with child categories. Delete child categories first.' 
      });
    }
    
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting category', error: error.message });
  }
});

module.exports = router;