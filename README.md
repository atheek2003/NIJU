# E-Commerce Website - Full Stack Application

A complete e-commerce web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) that enables users to browse products, view product details, and manage a shopping cart.

## Features

### User Features
- Browse products with filtering by category
- Sort products by price, name, rating, or date
- Pagination for large product catalogs
- View detailed product information
- Product ratings and reviews display
- Add products to shopping cart
- Update item quantities in cart
- Remove items from cart
- View cart summary with totals
- Stock availability indicators
- Responsive design for all devices

### Technical Features
- RESTful API architecture
- MongoDB database with Mongoose ODM
- React Context API for state management
- React Router for navigation
- Axios for HTTP requests
- Error handling and validation
- Loading states and user feedback
- Clean and maintainable code structure

## Technology Stack

### Frontend
- **React.js 18.x** - UI library
- **React Router 6.x** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and development server
- **CSS3** - Styling with Flexbox and Grid

### Backend
- **Node.js 18.x** - Runtime environment
- **Express.js 4.x** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 7.x** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Prerequisites

Before running this application, ensure you have the following installed:

- Node.js (version 18.x or higher)
- npm or yarn package manager
- MongoDB Atlas account (or local MongoDB installation)
- Git (for version control)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd AA
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
```

Replace `your_mongodb_connection_string` with your actual MongoDB Atlas connection string.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Running the Application

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`

### Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend application will run on `http://localhost:3000`

### Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

### Backend Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   ├── productController.js # Product business logic
│   └── cartController.js    # Cart business logic
├── models/
│   ├── Product.js           # Product schema
│   └── Cart.js              # Cart schema
├── routes/
│   ├── productRoutes.js     # Product API routes
│   └── cartRoutes.js        # Cart API routes
├── middleware/
│   └── errorHandler.js      # Global error handling
├── .env.example             # Environment variables template
├── .gitignore
├── package.json
└── server.js                # Application entry point
```

### Frontend Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── products/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductList.jsx
│   │   │   └── ProductFilter.jsx
│   │   └── cart/
│   │       ├── CartItem.jsx
│   │       └── CartSummary.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProductDetailsPage.jsx
│   │   └── CartPage.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── productService.js
│   │   └── cartService.js
│   ├── utils/
│   │   ├── formatCurrency.js
│   │   └── constants.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── .env.example
├── .gitignore
└── package.json
```

## API Endpoints

### Products

- `GET /api/products` - Get all products with filtering and pagination
  - Query params: `category`, `page`, `limit`, `sort`, `order`
- `GET /api/products/:id` - Get single product by ID
- `POST /api/products` - Create new product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart

- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart/:userId/items` - Add item to cart
- `PUT /api/cart/:userId/items/:productId` - Update item quantity
- `DELETE /api/cart/:userId/items/:productId` - Remove item from cart
- `DELETE /api/cart/:userId` - Clear entire cart

### Health Check

- `GET /api/health` - Server health status

## Database Schema

### Product Collection

```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  imageUrl: String,
  stock: Number,
  rating: Number,
  reviews: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Collection

```javascript
{
  userId: String,
  items: [{
    productId: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    imageUrl: String
  }],
  totalPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

### Backend (.env)

```
PORT=5000
NODE_ENV=development
MONGODB_URI=<your-mongodb-connection-string>
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Building for Production

### Build Frontend

```bash
cd frontend
npm run build
```

The production build will be created in the `frontend/dist` directory.

### Run Backend in Production

```bash
cd backend
npm start
```

## Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to Vercel or Netlify
3. Set environment variable: `VITE_API_BASE_URL` to your backend URL

### Backend Deployment (Heroku/Railway/Render)

1. Push code to Git repository
2. Connect repository to hosting platform
3. Set environment variables:
   - `MONGODB_URI`
   - `CLIENT_URL`
   - `NODE_ENV=production`
4. Deploy

### Database (MongoDB Atlas)

1. Create a MongoDB Atlas cluster
2. Set up database user with appropriate permissions
3. Configure IP whitelist
4. Copy connection string to `MONGODB_URI` environment variable

## Adding Sample Data

To populate your database with sample products, you can use MongoDB Compass or create a seed script.

Example product:

```javascript
{
  "name": "Sample Product",
  "description": "This is a sample product description",
  "price": 29.99,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300",
  "stock": 50,
  "rating": 4.5,
  "reviews": 120
}
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Verify MongoDB URI is correct
   - Check network connectivity
   - Ensure IP is whitelisted in MongoDB Atlas

2. **CORS Errors**
   - Verify `CLIENT_URL` in backend .env matches frontend URL
   - Check CORS middleware configuration

3. **Port Already in Use**
   - Change PORT in .env file
   - Kill process using the port

4. **Module Not Found**
   - Run `npm install` in both frontend and backend directories
   - Delete `node_modules` and `package-lock.json`, then reinstall

## Future Enhancements

- User authentication and authorization
- Payment gateway integration
- Order management system
- Product reviews and ratings functionality
- Wishlist feature
- Advanced search with filters
- Admin dashboard
- Email notifications
- Product recommendations
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For issues and questions, please create an issue in the repository.

## Acknowledgments

- Built as part of a prompt engineering demonstration
- Uses open-source technologies and libraries
- Designed for educational and commercial purposes

---

**Version**: 1.0.0  
**Last Updated**: November 2025
