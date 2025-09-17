const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

// Individual product addition script
const addSingleProduct = async (productData) => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    const product = new Product(productData);
    const savedProduct = await product.save();
    
    console.log('Product added successfully:');
    console.log(`- Name: ${savedProduct.name}`);
    console.log(`- Price: $${savedProduct.price}`);
    console.log(`- Category: ${savedProduct.category}`);
    console.log(`- ID: ${savedProduct._id}`);
    
    await mongoose.disconnect();
    return savedProduct;
  } catch (error) {
    console.error('Error adding product:', error.message);
    process.exit(1);
  }
};

// Sample products you can add one by one
const sampleProducts = [
  {
    name: "Apple iPhone 15 Pro",
    description: "The most powerful iPhone with A17 Pro chip, titanium design, and advanced camera system.",
    price: 999.99,
    category: "Electronics",
    brand: "Apple",
    countInStock: 25,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=iPhone+15+Pro",
    featured: true,
    rating: 4.8,
    numReviews: 150
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with S Pen, 200MP camera, and AI features.",
    price: 1199.99,
    category: "Electronics",
    brand: "Samsung",
    countInStock: 20,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Galaxy+S24",
    featured: true,
    rating: 4.7,
    numReviews: 98
  },
  {
    name: "MacBook Pro 16-inch",
    description: "Powerful laptop with M3 Pro chip, perfect for professional work and creative tasks.",
    price: 2499.99,
    category: "Electronics",
    brand: "Apple",
    countInStock: 15,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=MacBook+Pro",
    featured: true,
    rating: 4.9,
    numReviews: 75
  },
  {
    name: "Nike Air Max 90",
    description: "Classic running shoes with Air cushioning and iconic design.",
    price: 129.99,
    category: "Fashion",
    brand: "Nike",
    countInStock: 50,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Nike+Air+Max",
    featured: false,
    rating: 4.4,
    numReviews: 180
  },
  {
    name: "KitchenAid Stand Mixer",
    description: "Professional-grade stand mixer perfect for all your baking needs.",
    price: 449.99,
    category: "Home & Kitchen",
    brand: "KitchenAid",
    countInStock: 30,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=KitchenAid",
    featured: true,
    rating: 4.8,
    numReviews: 95
  }
];

// Function to add all sample products
const addAllSampleProducts = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    console.log('Adding sample products...');
    
    for (let i = 0; i < sampleProducts.length; i++) {
      const productData = sampleProducts[i];
      const product = new Product(productData);
      const savedProduct = await product.save();
      
      console.log(`${i + 1}. Added: ${savedProduct.name} - $${savedProduct.price}`);
    }
    
    console.log(`\n✅ Successfully added ${sampleProducts.length} products!`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error adding products:', error.message);
    process.exit(1);
  }
};

// Function to create admin user
const createAdminUser = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (adminExists) {
      console.log('Admin user already exists');
      await mongoose.disconnect();
      return;
    }
    
    const adminUser = new User({
      firstName: "Admin",
      lastName: "User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin"
    });
    
    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error creating admin user:', error.message);
    process.exit(1);
  }
};

// Command line interface
const args = process.argv.slice(2);
const command = args[0];

if (command === 'products') {
  addAllSampleProducts();
} else if (command === 'admin') {
  createAdminUser();
} else if (command === 'single') {
  // Add a single product (customize as needed)
  addSingleProduct(sampleProducts[0]);
} else {
  console.log('Usage:');
  console.log('  node addProducts.js products  # Add all sample products');
  console.log('  node addProducts.js admin     # Create admin user');
  console.log('  node addProducts.js single    # Add a single product');
  console.log('');
  console.log('Make sure MongoDB is running before executing these commands.');
  process.exit(0);
}