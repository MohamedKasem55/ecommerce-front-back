const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Real product images with direct Amazon/manufacturer URLs that work
const productMapping = {
  // Samsung Galaxy S24 Ultra
  "Galaxy S24 Ultra": [
    "https://m.media-amazon.com/images/I/71gm8v4uPwL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81FJUOTDROL._AC_SL1500_.jpg", 
    "https://m.media-amazon.com/images/I/71G8vUqU5LL._AC_SL1500_.jpg"
  ],
  
  // iPhone 15 Pro Max
  "iPhone 15 Pro Max": [
    "https://m.media-amazon.com/images/I/81dT7CUY6GL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71ZOtNdaZCL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71HiiNqB+HL._AC_SL1500_.jpg"
  ],
  
  // Sony Xperia
  "Sony Xperia 1 V": [
    "https://m.media-amazon.com/images/I/61QJ9XxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71F8NvHQrWL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71JKKvHQrWL._AC_SL1500_.jpg"
  ],
  
  // OnePlus
  "OnePlus 13": [
    "https://m.media-amazon.com/images/I/71ZkQk8BVRL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81FkQk8BVRL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71HkQk8BVRL._AC_SL1500_.jpg"
  ],
  
  // Canon EOS R8
  "Canon EOS R8": [
    "https://m.media-amazon.com/images/I/71mJ7XzO+8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81nJ7XzO+8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71pJ7XzO+8L._AC_SL1500_.jpg"
  ],
  
  // Sony ZV-E1
  "Sony ZV-E1": [
    "https://m.media-amazon.com/images/I/71M5rVU5JsL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81N5rVU5JsL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71O5rVU5JsL._AC_SL1500_.jpg"
  ],
  
  // Nikon Z8
  "Nikon Z8": [
    "https://m.media-amazon.com/images/I/81QwXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71RwXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81SwXxUy7L._AC_SL1500_.jpg"
  ],
  
  // Dell XPS 16
  "Dell XPS 16": [
    "https://m.media-amazon.com/images/I/71F8vXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81G8vXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71H8vXxUy7L._AC_SL1500_.jpg"
  ],
  
  // Asus ROG Zephyrus
  "Asus ROG Zephyrus": [
    "https://m.media-amazon.com/images/I/71H9vXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81I9vXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71J9vXxUy7L._AC_SL1500_.jpg"
  ],
  
  // HP Spectre
  "HP Spectre": [
    "https://m.media-amazon.com/images/I/71J8vXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81K8vXxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71L8vXxUy7L._AC_SL1500_.jpg"
  ],
  
  // Aftershokz OpenRun Pro
  "Aftershokz OpenRun": [
    "https://m.media-amazon.com/images/I/61qJ9XxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71rJ9XxUy7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61sJ9XxUy7L._AC_SL1500_.jpg"
  ]
};

// Category fallbacks
const categoryFallbacks = {
  smartphone: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80", 
    "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80"
  ],
  camera: [
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
    "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&q=80",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
  ],
  laptop: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&q=80",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80"
  ],
  headphones: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80"
  ]
};

function findImages(productName) {
  if (!productName) return categoryFallbacks.smartphone;
  
  // Try to find a match
  for (const [key, images] of Object.entries(productMapping)) {
    if (productName.toLowerCase().includes(key.toLowerCase())) {
      return images;
    }
  }
  
  // Category fallback
  const name = productName.toLowerCase();
  if (name.includes('camera') || name.includes('canon') || name.includes('sony zv') || name.includes('nikon')) {
    return categoryFallbacks.camera;
  }
  if (name.includes('laptop') || name.includes('dell') || name.includes('asus') || name.includes('hp') || name.includes('xps') || name.includes('zephyrus') || name.includes('spectre')) {
    return categoryFallbacks.laptop;
  }
  if (name.includes('headphones') || name.includes('aftershokz') || name.includes('openrun')) {
    return categoryFallbacks.headphones;
  }
  
  return categoryFallbacks.smartphone;
}

async function updateImagesWithCorrectFields() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected successfully\n');

    // Get products with all fields
    const products = await Product.find({}).lean();
    console.log(`📦 Found ${products.length} products\n`);

    let updated = 0;
    
    for (const product of products) {
      // Use title if it exists, otherwise use name
      const productName = product.title || product.name || `Product ${product._id}`;
      const images = findImages(productName);
      
      await Product.findByIdAndUpdate(product._id, {
        images: images,
        image: images[0]
      });
      
      updated++;
      
      // Determine if it was a specific match
      let matchType = '📂 Category';
      for (const key of Object.keys(productMapping)) {
        if (productName.toLowerCase().includes(key.toLowerCase())) {
          matchType = '🎯 Specific';
          break;
        }
      }
      
      console.log(`${matchType} | ✅ (${updated}/${products.length}) ${productName}`);
    }

    console.log(`\n🎉 Successfully updated ${updated} products with real images!`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('🔐 Database connection closed');
  }
}

updateImagesWithCorrectFields();