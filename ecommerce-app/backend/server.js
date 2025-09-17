const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const categoryRoutes = require('./routes/categories');
const checkDB = require('./middleware/dbCheck');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

// MongoDB connection with fallback to local database
const connectDB = async () => {
  // Try Atlas first
  if (process.env.MONGODB_URI && process.env.MONGODB_URI.includes('mongodb+srv')) {
    try {
      console.log('Attempting to connect to MongoDB Atlas...');
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000, // Short timeout for Atlas
        connectTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        maxPoolSize: 10,
        minPoolSize: 5,
        maxIdleTimeMS: 30000,
      });
      
      console.log('✅ Connected to MongoDB Atlas');
      return;
    } catch (error) {
      console.log('❌ MongoDB Atlas connection failed:', error.message);
      console.log('🔄 Falling back to local MongoDB...');
    }
  }
  
  // Fallback to local MongoDB
  try {
    const localURI = 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(localURI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    
    console.log('✅ Connected to local MongoDB');
    console.log('💡 To use Atlas: whitelist your IP at https://cloud.mongodb.com/');
  } catch (error) {
    console.error('❌ Both Atlas and local MongoDB failed');
    console.error('Local MongoDB error:', error.message);
    console.error('\n🛠️  IMMEDIATE SOLUTION:');
    console.error('1. Go to https://cloud.mongodb.com/ and whitelist your IP');
    console.error('2. Or install local MongoDB: brew install mongodb/brew/mongodb-community');
    
    console.log('⚠️  Server running in READ-ONLY mode (no database)');
    console.log('   API endpoints will return mock data until DB is connected');
  }
};

// Handle MongoDB connection events
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
  // Don't automatically reconnect to avoid infinite loops
  // Let mongoose handle reconnection automatically with its built-in logic
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected');
});

// Initialize connection
connectDB();

app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API is running!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', checkDB, productRoutes);
app.use('/api/orders', checkDB, orderRoutes);
app.use('/api/categories', checkDB, categoryRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown handling
const gracefulShutdown = (signal) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  
  // Close database connection
  mongoose.connection.close(false).then(() => {
    console.log('MongoDB connection closed');
    process.exit(0);
  }).catch((err) => {
    console.error('Error closing MongoDB connection:', err);
    process.exit(1);
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Global error handlers
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  gracefulShutdown('UNCAUGHT_EXCEPTION');
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  gracefulShutdown('UNHANDLED_REJECTION');
});

