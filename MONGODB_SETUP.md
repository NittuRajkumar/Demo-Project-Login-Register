# MongoDB Setup Guide for Auth App

## Prerequisites

Before running the application, ensure you have:
- Node.js (v14 or higher)
- MongoDB installed and running on your system

## MongoDB Installation

### Windows

1. **Download MongoDB Community Edition**
   - Visit: https://www.mongodb.com/try/download/community
   - Choose Windows OS
   - Download the MSI installer

2. **Install MongoDB**
   - Run the installer
   - Choose "Install MongoDB as a Service" (recommended)
   - Complete the installation

3. **Verify MongoDB Installation**
   ```powershell
   mongod --version
   ```

4. **Start MongoDB Service**
   ```powershell
   # If installed as service
   net start MongoDB
   
   # Or use mongod directly
   mongod
   ```

### Mac (Using Homebrew)

```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify installation
mongo --version
```

### Linux (Ubuntu/Debian)

```bash
# Install MongoDB
sudo apt-get install -y mongodb

# Start MongoDB service
sudo systemctl start mongodb

# Enable on startup
sudo systemctl enable mongodb

# Verify installation
mongod --version
```

## Project Setup

### 1. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (copy from .env.example)
copy .env.example .env

# Start the server
npm run dev
# or
npm start
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
# In the project root directory

# Install dependencies (if not already done)
npm install

# Create .env file (copy from .env.example)
copy .env.example .env

# Start the React app
npm start
```

The frontend will run on `http://localhost:3000`

## Configuration

### Backend (.env file)

```
# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/auth-app

# Server Port
PORT=5000

# JWT Secret (change in production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### Frontend (.env file)

```
# Backend API URL
REACT_APP_API_URL=http://localhost:5000/api/auth
```

## MongoDB Connection String Formats

### Local MongoDB
```
mongodb://localhost:27017/auth-app
```

### MongoDB Atlas (Cloud)
```
mongodb+srv://username:password@cluster0.mongodb.net/auth-app
```

### User Account
Replace `username` and `password` with your MongoDB credentials.

## Testing the Application

1. **Start MongoDB**
   ```powershell
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd server
   npm run dev
   ```

3. **Start Frontend (in another terminal)**
   ```bash
   npm start
   ```

4. **Open Browser**
   - Visit `http://localhost:3000`
   - Click "Register here" to create a new account
   - Enter your details (Full Name, Email, Password)
   - Click "Create Account"
   - You'll be automatically logged in and redirected to the dashboard

5. **Verify Data in MongoDB**
   ```bash
   # Open MongoDB shell
   mongosh
   
   # Use the database
   use auth-app
   
   # View all users
   db.users.find()
   
   # View specific user
   db.users.findOne({ email: "your-email@example.com" })
   ```

## API Endpoints

### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-03-09T10:30:00Z"
  }
}
```

### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-03-09T10:30:00Z"
  }
}
```

### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-03-09T10:30:00Z"
  }
}
```

## Troubleshooting

### MongoDB Connection Error
- **Issue**: "Cannot connect to MongoDB"
- **Solution**: 
  - Verify MongoDB is running: `mongod --version`
  - Check if port 27017 is available
  - Check MONGODB_URI in .env file

### Port Already in Use
- **Issue**: "Port 5000 already in use"
- **Solution**: 
  - Change PORT in server/.env file
  - Or kill process using the port

### CORS Error
- **Issue**: "CORS policy blocked request"
- **Solution**: 
  - Ensure backend is running
  - Check that REACT_APP_API_URL in frontend .env matches backend URL
  - Verify CORS is enabled in server.js

### Authentication Failed
- **Issue**: "Invalid token" or "Unauthorized"
- **Solution**: 
  - Clear browser localStorage
  - Log out and log back in
  - Check JWT_SECRET matches between requests

## Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  fullName: String,        // e.g., "John Doe"
  email: String,           // e.g., "john@example.com" (unique)
  password: String,        // Hashed with bcrypt
  createdAt: Date,         // Timestamp of account creation
  updatedAt: Date          // Timestamp of last update
}
```

## Security Features

✓ **Password Hashing** - Passwords are hashed using bcrypt with 10 salt rounds
✓ **JWT Authentication** - Secure token-based authentication
✓ **Email Validation** - Valid email format required
✓ **Password Requirements** - Minimum 6 characters
✓ **Unique Email Constraint** - Duplicate emails not allowed
✓ **CORS Protection** - Cross-origin requests validated
✓ **Input Validation** - All inputs validated before processing

## Production Deployment

### Important Changes for Production:

1. **Update JWT Secret**
   ```
   JWT_SECRET=your-production-secret-key-min-32-characters
   ```

2. **MongoDB Atlas**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/auth-app
   ```

3. **Environment Variables**
   - Never commit .env files to version control
   - Use environment variable services (Heroku, AWS, etc.)

4. **HTTPS**
   - Use HTTPS in production
   - Update API_URL to use https://

5. **Backend Deployment**
   - Deploy to services like: Heroku, Railway, Render, AWS, etc.
   - Update REACT_APP_API_URL to production backend URL

6. **Frontend Deployment**
   - Deploy to services like: Vercel, Netlify, AWS S3, etc.
   - Run `npm run build` before deployment

## Documentation Files

- `README.md` - General project documentation
- `PROJECT_STRUCTURE.md` - File structure and overview
- `MONGODB_SETUP.md` - This file
- `server/models/User.js` - User database schema
- `server/routes/auth.js` - Authentication API routes
- `src/context/AuthContext.js` - React authentication context

## Need Help?

1. Check error messages in browser console
2. Check server logs in terminal
3. Verify MongoDB connection
4. Review API response in Network tab (F12)
5. Check that all ports are available and listening

---

**Created**: March 2024
**Version**: 1.0.0
