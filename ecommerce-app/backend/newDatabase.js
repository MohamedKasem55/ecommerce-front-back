const mongoose = require('mongoose');
const Product = require('./models/Product');

// New MongoDB Atlas connection string for the new database
const NEW_DB_CONNECTION = "mongodb+srv://maboelkasem55:Mm_123456@cluster0.fnblpm1.mongodb.net/newshop?retryWrites=true&w=majority&appName=Cluster0";

// Sample new products data
const newProducts = [
  {
    name: "Premium Wireless Headphones",
    description: "High-quality noise-canceling wireless headphones with premium sound quality and long battery life.",
    price: 199.99,
    category: "Electronics",
    brand: "AudioTech",
    countInStock: 50,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"
    ],
    featured: true
  },
  {
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracking watch with heart rate monitoring, GPS, and smartphone connectivity.",
    price: 299.99,
    category: "Wearables",
    brand: "FitTrack",
    countInStock: 30,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500",
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500"
    ],
    featured: false
  },
  {
    name: "Organic Cotton T-Shirt",
    description: "Soft, comfortable organic cotton t-shirt in various colors. Sustainably made.",
    price: 29.99,
    category: "Clothing",
    brand: "EcoWear",
    countInStock: 100,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    ],
    featured: false
  },
  {
    name: "Professional Camera Lens",
    description: "High-performance 50mm lens for professional photography with excellent optical quality.",
    price: 899.99,
    category: "Photography",
    brand: "LensCraft",
    countInStock: 15,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500",
    images: [
      "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500"
    ],
    featured: true
  },
  {
    name: "Ergonomic Office Chair",
    description: "Comfortable ergonomic office chair with lumbar support and adjustable height.",
    price: 349.99,
    category: "Furniture",
    brand: "ComfortWork",
    countInStock: 25,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500"
    ],
    featured: false
  },
  {
    name: "Artisan Coffee Beans",
    description: "Premium single-origin coffee beans, roasted to perfection. Rich flavor profile.",
    price: 24.99,
    category: "Food & Beverage",
    brand: "RoastMaster",
    countInStock: 75,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500",
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500"
    ],
    featured: false
  }
];

async function createNewDatabaseWithProducts() {
  try {
    // Connect to the new database
    console.log('Connecting to new database...');
    await mongoose.connect(NEW_DB_CONNECTION);
    
    console.log('Connected to new MongoDB Atlas database: newshop');
    
    // Clear existing products (if any)
    await Product.deleteMany({});
    console.log('Cleared existing products from new database');
    
    // Insert new products
    const insertedProducts = await Product.insertMany(newProducts);
    console.log(`Successfully inserted ${insertedProducts.length} new products:`);
    
    insertedProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}) - $${product.price}`);
    });
    
    console.log('\nNew database setup completed successfully!');
    console.log('Database name: newshop');
    console.log('Total products added:', insertedProducts.length);
    
  } catch (error) {
    console.error('Error setting up new database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the function
createNewDatabaseWithProducts();