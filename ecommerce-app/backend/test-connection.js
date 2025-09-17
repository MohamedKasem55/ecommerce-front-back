const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('Connection string:', process.env.MONGODB_URI.replace(/\/\/.*@/, '//[CREDENTIALS]@'));
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    
    console.log('✅ SUCCESS: Connected to MongoDB Atlas!');
    
    // Test a simple operation
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📋 Available collections:', collections.map(c => c.name));
    
  } catch (error) {
    console.log('❌ FAILED: Could not connect to MongoDB Atlas');
    console.log('Error:', error.message);
    
    if (error.message.includes('IP') || error.message.includes('whitelist')) {
      console.log('\n🛠️  HOW TO FIX:');
      console.log('1. Go to https://cloud.mongodb.com/');
      console.log('2. Select your project and cluster');
      console.log('3. Click "Network Access" in the left sidebar');
      console.log('4. Click "Add IP Address"');
      console.log('5. Either:');
      console.log('   - Click "Add Current IP Address" to whitelist your current IP');
      console.log('   - Or add "0.0.0.0/0" to allow access from anywhere (less secure)');
      console.log('6. Wait a few minutes for the changes to take effect');
    }
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
}

testConnection();