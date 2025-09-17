const mongoose = require('mongoose');
const Category = require('./models/Category');

const seedCategories = [
  {
    title: 'Electronics',
    description: 'Latest gadgets & tech',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop&q=80',
    sortOrder: 1
  },
  {
    title: 'Fashion',
    description: 'Trendy clothing',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=100&h=100&fit=crop&q=80',
    sortOrder: 2
  },
  {
    title: 'Home & Garden',
    description: 'Decor & furniture',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=100&h=100&fit=crop&q=80',
    sortOrder: 3
  },
  {
    title: 'Books',
    description: 'Educational & fiction',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=100&h=100&fit=crop&q=80',
    sortOrder: 4
  },
  {
    title: 'Sports',
    description: 'Fitness & outdoor',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&q=80',
    sortOrder: 5
  },
  {
    title: 'Beauty',
    description: 'Skincare & makeup',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop&q=80',
    sortOrder: 6
  },
  {
    title: 'Automotive',
    description: 'Car accessories & parts',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100&h=100&fit=crop&q=80',
    sortOrder: 7
  },
  {
    title: 'Health & Wellness',
    description: 'Supplements & health products',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=100&h=100&fit=crop&q=80',
    sortOrder: 8
  }
];

const seedDatabase = async () => {
  try {
    await Category.deleteMany({});
    
    const categories = await Category.insertMany(seedCategories);
    console.log('Categories seeded successfully:');
    categories.forEach(category => {
      console.log(`- ${category.title} (${category.slug})`);
    });
    
    return categories;
  } catch (error) {
    console.error('Error seeding categories:', error);
    throw error;
  }
};

if (require.main === module) {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
  
  mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDatabase();
    console.log('Seeding completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Database connection error:', error);
    process.exit(1);
  });
}

module.exports = seedDatabase;