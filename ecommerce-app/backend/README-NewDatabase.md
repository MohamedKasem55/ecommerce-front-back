# New Database Setup Instructions

## Step 1: Atlas IP Whitelisting
To use the provided Atlas connection string, you need to whitelist your IP address:

1. Go to MongoDB Atlas Dashboard: https://cloud.mongodb.com/
2. Select your cluster (Cluster0)
3. Click on "Network Access" in the left sidebar
4. Click "Add IP Address"
5. Either add your current IP or use 0.0.0.0/0 for testing (allows all IPs)

## Step 2: Run the Database Setup

Once your IP is whitelisted, you can run either:

### For Atlas (Cloud Database):
```bash
node newDatabase.js
```

This will:
- Connect to your Atlas cluster using the provided connection string
- Create a new database called "newshop" 
- Add 6+ new products with different categories

### For Local MongoDB (if you have it running):
```bash
node setupLocalNewDB.js
```

## Connection Strings Used:

**Atlas (Cloud):**
```
mongodb+srv://maboelkasem55:Mm_123456@cluster0.fnblpm1.mongodb.net/newshop?retryWrites=true&w=majority&appName=Cluster0
```

**Local:**
```
mongodb://localhost:27017/newshop
```

## Products Added:
1. Premium Wireless Headphones - $199.99 (Electronics)
2. Smart Fitness Watch - $299.99 (Wearables)
3. Organic Cotton T-Shirt - $29.99 (Clothing)
4. Professional Camera Lens - $899.99 (Photography)
5. Ergonomic Office Chair - $349.99 (Furniture)
6. Artisan Coffee Beans - $24.99 (Food & Beverage)
7. Bluetooth Portable Speaker - $79.99 (Electronics)
8. Yoga Mat Premium - $49.99 (Fitness)

## Database Structure:
- **Database Name:** newshop (different from your existing "shop" database)
- **Collection:** products
- **Your existing database:** shop (remains untouched)

This setup keeps your original data safe while creating a completely new database with fresh products.