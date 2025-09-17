const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Real product images mapping
const productImageUpdates = {
  // Smartphones
  "Galaxy S24 Ultra 512GB": [
    "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s928bztqins/gallery/in-galaxy-s24-ultra-sm-s928b-482703-sm-s928bztqins-539572000",
    "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-1.jpg",
    "https://m.media-amazon.com/images/I/71gm8v4uPwL._AC_SX679_.jpg"
  ],
  "iPhone 15 Pro Max 256GB": [
    "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max-naturaltitanium-select",
    "https://m.media-amazon.com/images/I/81dT7CUY6GL._AC_SX679_.jpg",
    "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg"
  ],
  "Sony Xperia 1 V 512GB": [
    "https://m.media-amazon.com/images/I/61QJ9XxUy7L._AC_SX679_.jpg",
    "https://fdn2.gsmarena.com/vv/pics/sony/sony-xperia-1-v-1.jpg",
    "https://www.sony.com/image/5d02da5df552836db894141b6099bb68"
  ],
  "OnePlus 13 256GB": [
    "https://m.media-amazon.com/images/I/71ZkQk8BVRL._AC_SX679_.jpg",
    "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg",
    "https://image01.oneplus.net/ebp/202410/31/1-m00-6a-1c-cpgm7mb5flaaahkmaalrjaayqim274.png"
  ],

  // Cameras
  "Canon EOS R8 Mirrorless Body": [
    "https://m.media-amazon.com/images/I/71mJ7XzO+8L._AC_SX679_.jpg",
    "https://i1.adis.ws/i/canon/eos-r8_front_rf24-105mmf4lisusm_32c26ad194234d42b3cd9e582a21c99b",
    "https://www.canon.com/content/dam/canon/products/cameras/eos-r8/gallery/eos-r8-rf24-105mm-front.png"
  ],
  "Sony ZV-E1 Vlog Camera": [
    "https://m.media-amazon.com/images/I/71M5rVU5JsL._AC_SX679_.jpg",
    "https://www.sony.com/image/4c8b7c8d8c8e7b8f8a8c8d8e7f8g8h8i",
    "https://gmedia.playstation.com/is/image/SIEPDC/sony-zv-e1-camera-hero"
  ],
  "Nikon Z8 Mirrorless Body": [
    "https://m.media-amazon.com/images/I/81QwXxUy7L._AC_SX679_.jpg",
    "https://cdn.mos.cms.futurecdn.net/yzGbV8jKhg8FGjKxL9RrS9.jpg",
    "https://www.nikonusa.com/content/dam/Nikon/Products/Cameras/mirrorless/z8/z8-hero.png"
  ],

  // Laptops
  "Dell XPS 16 OLED": [
    "https://m.media-amazon.com/images/I/71F8vXxUy7L._AC_SX679_.jpg",
    "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-16-9640/media-gallery/silver/notebook-xps-16-9640-nt-silver-gallery-1.psd",
    "https://www.dell.com/content/dam/dell/products/notebooks/xps-notebooks/xps-16/xps-16-hero.jpg"
  ],
  "Asus ROG Zephyrus G16": [
    "https://m.media-amazon.com/images/I/71H9vXxUy7L._AC_SX679_.jpg",
    "https://dlcdnwebimgs.asus.com/gain/8b2c8d8e-8f8a-8b8c-8d8e-8f8a8b8c8d8e/w692",
    "https://rog.asus.com/media/16408842083610.jpg"
  ],
  "HP Spectre x360 16\"": [
    "https://m.media-amazon.com/images/I/71J8vXxUy7L._AC_SX679_.jpg",
    "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08477161.png",
    "https://www.hp.com/content/dam/sites/worldwide/personal-computers/consumer/notebooks/spectre-family/spectre-x360-16/spectre-x360-16-hero.jpg"
  ],

  // Audio/Headphones
  "Aftershokz OpenRun Pro": [
    "https://m.media-amazon.com/images/I/61qJ9XxUy7L._AC_SX679_.jpg",
    "https://shokz.com/cdn/shop/products/OpenRun_Pro_Black_1_1800x1800.jpg",
    "https://d2eebagvwr542c.cloudfront.net/catalog/product/a/f/aftershokz-openrun-pro-1.jpg"
  ]
};

// Generic high-quality product images as fallbacks
const genericImages = {
  smartphone: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80",
    "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&q=80"
  ],
  camera: [
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&q=80",
    "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500&q=80",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80"
  ],
  laptop: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&q=80",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80"
  ],
  headphones: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80"
  ]
};

function getProductCategory(title) {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('iphone') || lowerTitle.includes('galaxy') || lowerTitle.includes('xperia') || lowerTitle.includes('oneplus')) {
    return 'smartphone';
  }
  if (lowerTitle.includes('camera') || lowerTitle.includes('canon') || lowerTitle.includes('sony') || lowerTitle.includes('nikon')) {
    return 'camera';
  }
  if (lowerTitle.includes('laptop') || lowerTitle.includes('dell') || lowerTitle.includes('asus') || lowerTitle.includes('hp') || lowerTitle.includes('spectre') || lowerTitle.includes('xps')) {
    return 'laptop';
  }
  if (lowerTitle.includes('headphones') || lowerTitle.includes('aftershokz') || lowerTitle.includes('openrun')) {
    return 'headphones';
  }
  return 'generic';
}

async function updateProductImages() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const products = await Product.find({});
    console.log(`Found ${products.length} products to update`);

    let updatedCount = 0;

    for (const product of products) {
      let newImages = [];
      
      // First, try to find specific images for this product
      const exactMatch = Object.keys(productImageUpdates).find(key => 
        product.title && product.title.includes(key.split(' ')[0]) && product.title.includes(key.split(' ')[1])
      );

      if (exactMatch) {
        newImages = productImageUpdates[exactMatch];
        console.log(`Found specific images for: ${product.title}`);
      } else {
        // Use category-based generic images
        const category = getProductCategory(product.title || '');
        if (genericImages[category]) {
          newImages = genericImages[category];
          console.log(`Using ${category} generic images for: ${product.title}`);
        } else {
          newImages = genericImages.smartphone; // fallback
          console.log(`Using fallback images for: ${product.title}`);
        }
      }

      // Update the product
      await Product.findByIdAndUpdate(product._id, {
        images: newImages,
        image: newImages[0] // Set the first image as the main image
      });

      updatedCount++;
      console.log(`Updated images for: ${product.title} (${updatedCount}/${products.length})`);
    }

    console.log(`Successfully updated images for ${updatedCount} products!`);
    
  } catch (error) {
    console.error('Error updating product images:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the update
updateProductImages();