const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
require('dotenv').config();

const products = [
  // Electronics - Smartphones
  {
    name: 'iPhone 15 Pro',
    description: 'Latest Apple iPhone with titanium design, A17 Pro chip, and Pro camera system. Features 5G connectivity, Face ID, and iOS 17.',
    price: 999.99,
    brand: 'Apple',
    countInStock: 50,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
    ],
    rating: 4.8,
    numReviews: 324,
    featured: true,
    categoryName: 'Smartphones'
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android smartphone with S Pen, 200MP camera, and AI features. Includes 512GB storage and titanium build.',
    price: 1199.99,
    brand: 'Samsung',
    countInStock: 35,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500'
    ],
    rating: 4.7,
    numReviews: 189,
    featured: true,
    categoryName: 'Smartphones'
  },

  // Electronics - Laptops
  {
    name: 'MacBook Pro 16" M3',
    description: 'Powerful laptop with M3 chip, 16GB RAM, 512GB SSD. Perfect for professional work, coding, and creative tasks.',
    price: 2399.99,
    brand: 'Apple',
    countInStock: 25,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    ],
    rating: 4.9,
    numReviews: 156,
    featured: true,
    categoryName: 'Laptops'
  },
  {
    name: 'Dell XPS 13 Plus',
    description: 'Ultra-thin Windows laptop with 13th Gen Intel Core i7, 16GB RAM, and stunning OLED display.',
    price: 1599.99,
    brand: 'Dell',
    countInStock: 40,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500'
    ],
    rating: 4.5,
    numReviews: 98,
    featured: false,
    categoryName: 'Laptops'
  },

  // Electronics - Headphones
  {
    name: 'AirPods Pro (2nd Gen)',
    description: 'Premium noise-cancelling earbuds with spatial audio, adaptive transparency, and up to 6 hours of listening time.',
    price: 249.99,
    brand: 'Apple',
    countInStock: 75,
    image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500',
    images: [
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    ],
    rating: 4.6,
    numReviews: 412,
    featured: true,
    categoryName: 'Headphones'
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Industry-leading noise canceling headphones with exceptional sound quality and 30-hour battery life.',
    price: 399.99,
    brand: 'Sony',
    countInStock: 60,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500',
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500'
    ],
    rating: 4.8,
    numReviews: 287,
    featured: false,
    categoryName: 'Headphones'
  },

  // Electronics - Watches
  {
    name: 'Apple Watch Series 9',
    description: 'Advanced smartwatch with health monitoring, fitness tracking, and cellular connectivity. 45mm GPS + Cellular.',
    price: 529.99,
    brand: 'Apple',
    countInStock: 45,
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    ],
    rating: 4.7,
    numReviews: 203,
    featured: true,
    categoryName: 'Watches'
  },
  {
    name: 'Rolex Submariner',
    description: 'Luxury Swiss diving watch with automatic movement, 300m water resistance, and iconic design.',
    price: 8550.00,
    brand: 'Rolex',
    countInStock: 3,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500',
    images: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500',
      'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=500'
    ],
    rating: 5.0,
    numReviews: 45,
    featured: true,
    categoryName: 'Watches'
  },

  // Fashion
  {
    name: 'Levi\'s 501 Original Jeans',
    description: 'Classic straight-leg jeans with authentic fit and timeless style. Made with premium denim and traditional craftsmanship.',
    price: 89.99,
    brand: 'Levi\'s',
    countInStock: 120,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500'
    ],
    rating: 4.4,
    numReviews: 89,
    featured: false,
    categoryName: 'Fashion'
  },
  {
    name: 'Nike Air Max 270',
    description: 'Modern lifestyle sneakers with Max Air unit for all-day comfort. Features breathable mesh upper and rubber outsole.',
    price: 150.00,
    brand: 'Nike',
    countInStock: 85,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500'
    ],
    rating: 4.5,
    numReviews: 167,
    featured: false,
    categoryName: 'Fashion'
  },

  // Home & Garden
  {
    name: 'KitchenAid Stand Mixer',
    description: 'Professional 6-quart stand mixer with 10 speeds and multiple attachments. Perfect for baking and cooking.',
    price: 449.99,
    brand: 'KitchenAid',
    countInStock: 30,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500'
    ],
    rating: 4.8,
    numReviews: 234,
    featured: false,
    categoryName: 'Home & Garden'
  },

  // Sports & Outdoors
  {
    name: 'Peloton Bike+',
    description: 'Interactive fitness bike with live and on-demand classes. Features rotating HD touchscreen and premium sound.',
    price: 2495.00,
    brand: 'Peloton',
    countInStock: 15,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'
    ],
    rating: 4.6,
    numReviews: 145,
    featured: true,
    categoryName: 'Sports & Outdoors'
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get all categories to map names to IDs
    const categories = await Category.find({});
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    console.log('Available categories:', Object.keys(categoryMap));

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Process products and assign category IDs
    const processedProducts = products.map(product => {
      const { categoryName, ...productData } = product;
      const categoryId = categoryMap[categoryName];
      
      if (!categoryId) {
        console.warn(`Category '${categoryName}' not found for product '${product.name}'`);
        return null;
      }

      return {
        ...productData,
        category: categoryId
      };
    }).filter(Boolean);

    // Insert new products
    const createdProducts = await Product.insertMany(processedProducts);
    console.log('Products seeded successfully:', createdProducts.length);
    
    // Display created products with their categories
    for (const product of createdProducts) {
      const populatedProduct = await Product.findById(product._id).populate('category');
      console.log(`${populatedProduct.name} - Category: ${populatedProduct.category.name} - Price: $${populatedProduct.price}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();