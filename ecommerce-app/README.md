# Full-Stack E-Commerce Application

A modern, full-featured e-commerce application built with React.js frontend and Node.js/Express backend, using MongoDB for data storage.

## 🚀 Features

### Frontend (React.js)
- **User Authentication**: Register, login, logout functionality
- **Product Browsing**: Browse products with categories, search, and filtering
- **Product Details**: Detailed product pages with reviews and ratings
- **Shopping Cart**: Add/remove items, quantity management, persistent cart
- **User Dashboard**: Profile management and order history
- **Responsive Design**: Mobile-first responsive design
- **Modern UI**: Clean, professional interface with smooth animations

### Backend (Node.js/Express)
- **RESTful API**: Well-structured REST endpoints
- **Authentication**: JWT-based authentication system
- **User Management**: Registration, login, profile updates
- **Product Management**: CRUD operations for products
- **Order Management**: Order creation, tracking, and status updates
- **Role-based Access**: Admin and user roles with appropriate permissions
- **Security**: Password hashing, input validation, CORS enabled

### Database (MongoDB)
- **User Schema**: Complete user profiles with addresses and preferences
- **Product Schema**: Detailed product information with categories and inventory
- **Order Schema**: Comprehensive order tracking with items and status
- **Review System**: Product reviews and ratings

## 🛠️ Technology Stack

### Frontend
- **React.js 18+** - Modern React with hooks and functional components
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - State management for auth and cart
- **CSS3** - Modern styling with flexbox and grid
- **TypeScript** - Type safety (configured but can use JavaScript)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
ecommerce-app/
├── backend/
│   ├── middleware/
│   │   └── auth.js              # Authentication middleware
│   ├── models/
│   │   ├── User.js             # User model
│   │   ├── Product.js          # Product model
│   │   └── Order.js            # Order model
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   ├── products.js         # Product routes
│   │   └── orders.js           # Order routes
│   ├── .env                    # Environment variables
│   ├── server.js               # Main server file
│   ├── seedData.js             # Database seeding script
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js        # Navigation component
    │   │   ├── ProductCard.js   # Product display component
    │   │   └── ProtectedRoute.js # Route protection
    │   ├── context/
    │   │   ├── AuthContext.js   # Authentication state
    │   │   └── CartContext.js   # Shopping cart state
    │   ├── pages/
    │   │   ├── Home.js          # Homepage
    │   │   ├── Login.js         # Login page
    │   │   ├── Register.js      # Registration page
    │   │   ├── Products.js      # Product listing
    │   │   ├── ProductDetail.js # Product details
    │   │   ├── Cart.js          # Shopping cart
    │   │   ├── Checkout.js      # Checkout process
    │   │   ├── Profile.js       # User profile
    │   │   └── Orders.js        # Order history
    │   ├── services/
    │   │   └── api.js           # API service layer
    │   ├── App.tsx              # Main app component
    │   └── App.css              # Global styles
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-app
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file and configure:
   # MONGODB_URI=mongodb://localhost:27017/ecommerce
   # JWT_SECRET=your_jwt_secret_key_here
   # PORT=5000
   
   # Seed the database with sample data
   npm run seed
   
   # Start development server
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   
   # Start development server
   npm start
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔑 Sample Credentials

After running the seed script, you can use these credentials:

**Admin Account:**
- Email: admin@example.com
- Password: admin123

**Regular User Account:**
- Email: user@example.com
- Password: user123

## 🛡️ API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with pagination, filtering)
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/categories` - Get product categories
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `POST /api/products/:id/reviews` - Add product review

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/myorders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/pay` - Update order payment status
- `GET /api/orders` - Get all orders (admin only)
- `PUT /api/orders/:id/deliver` - Mark order as delivered (admin only)

## 🎨 Key Features Explained

### Authentication System
- JWT-based authentication with refresh tokens
- Password hashing using bcrypt
- Protected routes for authenticated users
- Role-based access control (user/admin)

### Shopping Cart
- Persistent cart using localStorage
- Real-time cart updates
- Quantity management
- Price calculations with tax and shipping

### Product Management
- Product categorization and filtering
- Search functionality
- Featured products
- Review and rating system
- Inventory management

### Order Processing
- Complete checkout flow
- Order tracking and status updates
- Order history for users
- Admin order management

## 🔧 Development Scripts

### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm run seed     # Seed database with sample data
```

### Frontend
```bash
npm start        # Start development server
npm run build    # Build for production
npm test         # Run tests
```

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables
2. Configure MongoDB connection
3. Build and deploy to your preferred platform (Heroku, Railway, etc.)

### Frontend Deployment
1. Set the API URL in environment variables
2. Build the application: `npm run build`
3. Deploy to static hosting (Netlify, Vercel, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🐛 Known Issues & Future Enhancements

### Known Issues
- Payment integration not implemented (placeholder)
- Email notifications not configured
- Image upload functionality uses placeholder images

### Future Enhancements
- Payment gateway integration (Stripe/PayPal)
- Email notifications for orders
- Advanced search and filtering
- Product image upload
- Inventory alerts
- Customer support chat
- Mobile app version
- Multi-language support
- Advanced analytics dashboard

## 📞 Support

For support or questions, please open an issue in the repository or contact the development team.