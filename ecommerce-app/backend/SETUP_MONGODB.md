# MongoDB Setup Guide

## Option 1: Install MongoDB Locally (Recommended)

### For macOS:
1. **Install via Homebrew:**
   ```bash
   # Add MongoDB tap
   brew tap mongodb/brew
   
   # Install MongoDB Community Edition
   brew install mongodb-community@7.0
   
   # Start MongoDB service
   brew services start mongodb/brew/mongodb-community@7.0
   ```

2. **Or download directly:**
   - Visit [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download MongoDB Community Server for macOS
   - Follow installation instructions

### For Windows:
1. **Download MongoDB:**
   - Visit [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download MongoDB Community Server for Windows
   - Run the installer and follow setup wizard

2. **Start MongoDB:**
   - MongoDB will start automatically as a Windows service
   - Or manually: `mongod --dbpath C:\data\db`

### For Linux (Ubuntu/Debian):
```bash
# Import MongoDB public key
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Add MongoDB repository
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update packages and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Option 2: Use MongoDB Atlas (Cloud)

1. **Create Atlas Account:**
   - Visit [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for a free account

2. **Create Cluster:**
   - Choose "Build a Database" (free tier)
   - Select cloud provider and region
   - Create cluster (takes 5-10 minutes)

3. **Setup Database Access:**
   - Go to "Database Access"
   - Add new database user
   - Choose username/password authentication
   - Grant "Atlas admin" privileges

4. **Configure Network Access:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow access from anywhere" (0.0.0.0/0) for development

5. **Get Connection String:**
   - Go to "Databases" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<username>` and `<password>` with your credentials

6. **Update .env file:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```

## Option 3: Use Docker

```bash
# Pull MongoDB image
docker pull mongo:7.0

# Run MongoDB container
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -v mongodb_data:/data/db \
  mongo:7.0

# Check if running
docker ps
```

## After MongoDB is Running

1. **Test connection:**
   ```bash
   # If installed locally
   mongosh
   
   # Or check if port is accessible
   telnet localhost 27017
   ```

2. **Add sample data:**
   ```bash
   # Add admin user
   node addProducts.js admin
   
   # Add sample products
   node addProducts.js products
   ```

3. **Start the application:**
   ```bash
   # Terminal 1: Start backend
   npm run dev
   
   # Terminal 2: Start frontend
   cd ../frontend
   npm start
   ```

## Troubleshooting

### Connection Issues:
- Ensure MongoDB is running: `brew services list | grep mongo`
- Check port 27017 is not blocked
- Verify connection string in .env file

### Permission Issues:
```bash
# Fix MongoDB permissions (macOS)
sudo chown -R $(whoami) /usr/local/var/mongodb
sudo chown -R $(whoami) /usr/local/var/log/mongodb
```

### Database Issues:
```bash
# Connect to MongoDB shell
mongosh

# List databases
show dbs

# Use ecommerce database
use ecommerce

# List collections
show collections

# View products
db.products.find().pretty()
```

## Quick Start Commands

```bash
# 1. Start MongoDB (choose one)
brew services start mongodb/brew/mongodb-community@7.0  # macOS
sudo systemctl start mongod                             # Linux
# Windows: MongoDB starts automatically

# 2. Create admin user
node addProducts.js admin

# 3. Add sample products
node addProducts.js products

# 4. Start backend server
npm run dev

# 5. In another terminal, start frontend
cd ../frontend && npm start
```

Your e-commerce app should now be running with sample data!