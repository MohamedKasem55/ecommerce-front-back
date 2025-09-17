const mongoose = require('mongoose');

// Middleware to check database connection before processing requests
const checkDB = (req, res, next) => {
  if (mongoose.connection.readyState === 1) {
    // Connected
    next();
  } else {
    // Not connected - return mock data or error
    console.log('Database not connected, returning mock response');
    
    if (req.path.includes('/products')) {
      return res.json({
        message: 'Database not connected - showing mock data',
        products: [
          {
            _id: '1',
            name: 'Sample Product',
            price: 99.99,
            description: 'This is mock data - please connect to database',
            image: 'https://via.placeholder.com/300x200?text=Mock+Product',
            category: 'sample',
            featured: true
          }
        ]
      });
    }
    
    // For other endpoints
    res.status(503).json({
      error: 'Database not connected',
      message: 'Please whitelist your IP in MongoDB Atlas or install local MongoDB',
      solutions: [
        'Go to https://cloud.mongodb.com/ and whitelist your IP',
        'Install local MongoDB: brew install mongodb/brew/mongodb-community'
      ]
    });
  }
};

module.exports = checkDB;