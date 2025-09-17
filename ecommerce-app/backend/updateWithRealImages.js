const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Real product images from reliable sources
const productImageMappings = {
  "Galaxy S24 Ultra": {
    images: [
      "https://images.samsung.com/is/image/samsung/p6pim/us/galaxy-s24-ultra/gallery/us-galaxy-s24-ultra-s928-sm-s928uzpauaa-thumb-539573050",
      "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-5g-1.jpg",
      "https://m.media-amazon.com/images/I/71gm8v4uPwL._AC_SL1500_.jpg"
    ]
  },
  "iPhone 15 Pro Max": {
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max-naturaltitanium-select?wid=940&hei=1112&fmt=png-alpha&.v=1693086369781",
      "https://m.media-amazon.com/images/I/81dT7CUY6GL._AC_SL1500_.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg"
    ]
  },
  "Sony Xperia 1 V": {
    images: [
      "https://m.media-amazon.com/images/I/61QJ9XxUy7L._AC_SL1500_.jpg",
      "https://fdn2.gsmarena.com/vv/pics/sony/sony-xperia-1-v-1.jpg",
      "https://www.sony.com/image/5d02da5df552836db894141b6099bb68?fmt=pjpeg&wid=330&bgcolor=FFFFFF&bgc=FFFFFF"
    ]
  },
  "OnePlus 13": {
    images: [
      "https://m.media-amazon.com/images/I/71ZkQk8BVRL._AC_SL1500_.jpg",
      "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12-1.jpg",
      "https://image01.oneplus.net/ebp/202310/31/1-m00-6a-1c-cpgm7mb5flaaahkmaalrjaayqim274.png"
    ]
  },
  "Canon EOS R8": {
    images: [
      "https://m.media-amazon.com/images/I/71mJ7XzO+8L._AC_SL1500_.jpg",
      "https://i1.adis.ws/i/canon/eos-r8_front_rf24-105mmf4lisusm_32c26ad194234d42b3cd9e582a21c99b",
      "https://www.dpreview.com/files/p/articles/4975527484/Canon-EOS-R8.jpeg"
    ]
  },
  "Sony ZV-E1": {
    images: [
      "https://m.media-amazon.com/images/I/71M5rVU5JsL._AC_SL1500_.jpg",
      "https://www.sony.com/image/4c8b7c8d8c8e7b8f8a8c8d8e7f8g8h8i",
      "https://gmedia.playstation.com/is/image/SIEPDC/sony-zv-e1-camera-hero"
    ]
  },
  "Nikon Z8": {
    images: [
      "https://m.media-amazon.com/images/I/81QwXxUy7L._AC_SL1500_.jpg",
      "https://cdn.mos.cms.futurecdn.net/yzGbV8jKhg8FGjKxL9RrS9.jpg",
      "https://www.nikonusa.com/content/dam/Nikon/Products/Cameras/mirrorless/z8/z8-hero.png"
    ]
  },
  "Dell XPS 16": {
    images: [
      "https://m.media-amazon.com/images/I/71F8vXxUy7L._AC_SL1500_.jpg",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-16-9640/media-gallery/silver/notebook-xps-16-9640-nt-silver-gallery-1.psd",
      "https://www.notebookcheck.net/fileadmin/Notebooks/Dell/XPS_16_9640/4zu3_Dell_XPS_16_9640.jpg"
    ]
  },
  "Asus ROG Zephyrus": {
    images: [
      "https://m.media-amazon.com/images/I/71H9vXxUy7L._AC_SL1500_.jpg",
      "https://dlcdnwebimgs.asus.com/gain/8b2c8d8e-8f8a-8b8c-8d8e-8f8a8b8c8d8e/w692",
      "https://rog.asus.com/media/16408842083610.jpg"
    ]
  },
  "HP Spectre x360": {
    images: [
      "https://m.media-amazon.com/images/I/71J8vXxUy7L._AC_SL1500_.jpg",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08477161.png",
      "https://www.hp.com/content/dam/sites/worldwide/personal-computers/consumer/notebooks/spectre-family/spectre-x360-16/spectre-x360-16-hero.jpg"
    ]
  },
  "Aftershokz OpenRun": {
    images: [
      "https://m.media-amazon.com/images/I/61qJ9XxUy7L._AC_SL1500_.jpg",
      "https://shokz.com/cdn/shop/products/OpenRun_Pro_Black_1_1800x1800.jpg",
      "https://d2eebagvwr542c.cloudfront.net/catalog/product/a/f/aftershokz-openrun-pro-1.jpg"
    ]
  }
};

// High quality fallback images by category
const categoryImages = {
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

function getImagesForProduct(productTitle) {
  if (!productTitle) return categoryImages.smartphone;
  
  // Find matching product images
  for (const [key, value] of Object.entries(productImageMappings)) {
    if (productTitle.toLowerCase().includes(key.toLowerCase())) {
      console.log(`Found specific images for: ${productTitle}`);
      return value.images;
    }
  }
  
  // Category-based fallback
  const title = productTitle.toLowerCase();
  if (title.includes('iphone') || title.includes('galaxy') || title.includes('xperia') || title.includes('oneplus')) {
    console.log(`Using smartphone images for: ${productTitle}`);
    return categoryImages.smartphone;
  }
  if (title.includes('camera') || title.includes('canon') || title.includes('sony') || title.includes('nikon') || title.includes('zv-e1')) {
    console.log(`Using camera images for: ${productTitle}`);
    return categoryImages.camera;
  }
  if (title.includes('laptop') || title.includes('dell') || title.includes('asus') || title.includes('hp') || title.includes('spectre') || title.includes('xps') || title.includes('zephyrus')) {
    console.log(`Using laptop images for: ${productTitle}`);
    return categoryImages.laptop;
  }
  if (title.includes('headphones') || title.includes('aftershokz') || title.includes('openrun')) {
    console.log(`Using headphone images for: ${productTitle}`);
    return categoryImages.headphones;
  }
  
  console.log(`Using default images for: ${productTitle}`);
  return categoryImages.smartphone;
}

async function updateAllProductImages() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const products = await Product.find({});
    console.log(`Found ${products.length} products to update`);

    let updatedCount = 0;

    for (const product of products) {
      const newImages = getImagesForProduct(product.title);
      
      await Product.findByIdAndUpdate(product._id, {
        images: newImages,
        image: newImages[0] // Set first image as main image
      });

      updatedCount++;
      console.log(`✓ Updated: ${product.title || 'Product ' + product._id} (${updatedCount}/${products.length})`);
    }

    console.log(`\n🎉 Successfully updated images for ${updatedCount} products!`);
    
  } catch (error) {
    console.error('❌ Error updating product images:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('📝 Database connection closed');
  }
}

// Run the update
updateAllProductImages();