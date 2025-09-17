const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const sampleCategories = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Latest electronic devices and gadgets",
    image: "https://via.placeholder.com/400x300/0066cc/ffffff?text=Electronics"
  },
  {
    name: "Clothing",
    slug: "clothing",
    description: "Fashion and apparel for all occasions",
    image: "https://via.placeholder.com/400x300/cc6600/ffffff?text=Clothing"
  },
  {
    name: "Home & Garden",
    slug: "home-garden",
    description: "Everything for your home and garden",
    image: "https://via.placeholder.com/400x300/009900/ffffff?text=Home+Garden"
  },
  {
    name: "Books",
    slug: "books",
    description: "Books and educational materials",
    image: "https://via.placeholder.com/400x300/663399/ffffff?text=Books"
  },
  {
    name: "Sports & Outdoors",
    slug: "sports-outdoors",
    description: "Sports equipment and outdoor gear",
    image: "https://via.placeholder.com/400x300/cc3300/ffffff?text=Sports"
  }
];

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
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise canceling headphones with exceptional sound quality.",
    price: 349.99,
    category: "Electronics",
    brand: "Sony",
    countInStock: 40,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Sony+Headphones",
    featured: false,
    rating: 4.6,
    numReviews: 210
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
    name: "Levi's 501 Original Jeans",
    description: "The original straight fit jeans that started it all. Classic 5-pocket styling.",
    price: 89.99,
    category: "Fashion",
    brand: "Levi's",
    countInStock: 75,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Levis+501",
    featured: false,
    rating: 4.3,
    numReviews: 320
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
  },
  {
    name: "Instant Pot Duo 7-in-1",
    description: "Multi-functional electric pressure cooker that replaces 7 kitchen appliances.",
    price: 79.99,
    category: "Home & Kitchen",
    brand: "Instant Pot",
    countInStock: 60,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Instant+Pot",
    featured: false,
    rating: 4.5,
    numReviews: 450
  },
  {
    name: "Fitbit Charge 5",
    description: "Advanced fitness tracker with built-in GPS, heart rate monitoring, and health insights.",
    price: 179.99,
    category: "Health & Fitness",
    brand: "Fitbit",
    countInStock: 35,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Fitbit+Charge",
    featured: false,
    rating: 4.2,
    numReviews: 130
  },
  {
    name: "The Great Gatsby Book",
    description: "Classic American literature masterpiece by F. Scott Fitzgerald.",
    price: 12.99,
    category: "Books",
    brand: "Scribner",
    countInStock: 100,
    image: "https://via.placeholder.com/300x300/1a1a1a/ffffff?text=Great+Gatsby",
    featured: false,
    rating: 4.7,
    numReviews: 280
  }
];

const sampleAdmin = {
  firstName: "Admin",
  lastName: "User",
  email: "admin@example.com",
  password: "admin123",
  role: "admin"
};

const sampleUser = {
  firstName: "John",
  lastName: "Doe",
  email: "user@example.com",
  password: "user123",
  role: "user"
};

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});

    console.log('Creating admin user...');
    const adminUser = new User(sampleAdmin);
    await adminUser.save();

    console.log('Creating sample user...');
    const regularUser = new User(sampleUser);
    await regularUser.save();

    console.log('Creating sample categories...');
    const createdCategories = await Category.insertMany(sampleCategories);
    
    // Create a mapping of category names to ObjectIds
    const categoryMap = {};
    createdCategories.forEach(category => {
      categoryMap[category.name] = category._id;
    });

    console.log('Creating sample products...');
    const productsWithCategoryIds = sampleProducts.map(product => ({
      ...product,
      category: categoryMap[product.category] || createdCategories[0]._id
    }));
    
    await Product.insertMany(productsWithCategoryIds);

    console.log('Database seeded successfully!');
    console.log('Admin credentials: admin@example.com / admin123');
    console.log('User credentials: user@example.com / user123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}