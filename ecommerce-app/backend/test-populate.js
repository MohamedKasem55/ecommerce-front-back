const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const testPopulate = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Test getting one product with category population
    const product = await Product.findOne()
      .populate('category', 'name slug image');
    
    console.log('Product with category:', JSON.stringify(product, null, 2));

    // Test getting categories
    const categories = await Category.find({});
    console.log('\nCategories:');
    categories.forEach(cat => {
      console.log(`${cat.name} - ID: ${cat._id} - Slug: ${cat.slug}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

testPopulate();