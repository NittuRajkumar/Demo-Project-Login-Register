# 🚀 Quick Start Guide - MongoDB Auth App

Get your login and registration app running with MongoDB in 5 minutes!

## Prerequisites

Before starting, make sure you have:
- ✅ Node.js installed (v14+)
- ✅ MongoDB installed and running
- ✅ MongoDB shell access (mongosh or mongo)

## Quick Setup

### Step 1: Start MongoDB

**Windows:**
```powershell
mongod
```

**Mac (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongodb
```

### Step 2: Backend Setup & Start

```bash
# Navigate to server folder
cd server

# Install backend dependencies
npm install

# Start backend server
npm run dev
```

You should see: `✓ Server running on http://localhost:5000`

### Step 3: Frontend Setup & Start (New Terminal)

```bash
# From project root (not inside server/)
npm install

# Start React frontend
npm start
```

The app will automatically open at `http://localhost:3000`

## Testing the App

### Create an Account

1. Click "Register here"
2. Fill in the form:
   - Full Name: Your name
   - Email: your-email@example.com
   - Password: At least 6 characters
   - Confirm Password: Same as above
3. Click "Create Account"
4. ✅ Success! You're logged in

### Login

1. Click "Login here" or refresh the page after logout
2. Enter your email and password
3. Click "Login"
4. ✅ You're on the dashboard!

### Verify Data in MongoDB

```bash
# Open MongoDB shell
mongosh

# Switch to database
use auth-app

# View all users
db.users.find()

# See your user data
db.users.findOne({ email: "your-email@example.com" })
```

## Project Structure

```
project-root/
├── src/                          # React Frontend
│   ├── pages/
│   │   ├── LoginPage.js         # Login component
│   │   └── RegisterPage.js      # Register component
│   ├── components/
│   │   ├── Dashboard.js         # Protected dashboard
│   │   └── ProtectedRoute.js    # Route protection
│   ├── context/
│   │   └── AuthContext.js       # Auth logic (NOW with API calls!)
│   └── App.js                   # Main app
│
├── server/                       # Node.js Backend
│   ├── models/
│   │   └── User.js              # MongoDB schema (with bcrypt!)
│   ├── routes/
│   │   └── auth.js              # API endpoints
│   ├── server.js                # Backend entry point
│   ├── package.json
│   ├── .env                     # Environment variables
│   └── README.md
│
├── public/
│   └── index.html
│
├── .env                         # Frontend env
├── package.json
├── MONGODB_SETUP.md             # MongoDB guide
├── README.md
└── PROJECT_STRUCTURE.md
```

## What's Different from localStorage?

### Before (localStorage):
- ❌ User data stored in browser only
- ❌ No real authentication
- ❌ Passwords stored in plain text
- ❌ Data lost when browser data cleared

### Now (MongoDB + Backend):
- ✅ User data stored in database
- ✅ Secure JWT authentication
- ✅ Passwords hashed with bcrypt
- ✅ Persistent data across devices
- ✅ Real backend validation
- ✅ Scalable and production-ready

## API Endpoints

### Register
```
POST http://localhost:5000/api/auth/register
Body: {
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
```

### Get User
```
GET http://localhost:5000/api/auth/me
Headers: Authorization: Bearer <JWT_TOKEN>
```

## Troubleshooting

### Problem: "Cannot connect to MongoDB"
```
Solution:
1. Check if mongod is running
2. Verify MONGODB_URI in server/.env is correct
3. Ensure port 27017 is available
```

### Problem: "Port 5000 already in use"
```
Solution:
1. Change PORT in server/.env to another port (e.g., 5001)
2. Or kill process using port: 
   Windows: netstat -ano | findstr :5000
   Mac/Linux: lsof -ti:5000 | xargs kill
```

### Problem: "CORS Error"
```
Solution:
1. Check backend is running on port 5000
2. Verify REACT_APP_API_URL in .env is http://localhost:5000/api/auth
3. Restart both frontend and backend
```

### Problem: "Email already registered"
```
Solution:
1. Use a different email address, or
2. Find and delete user from MongoDB:
   db.users.deleteOne({ email: "your-email@example.com" })
```

## Key Improvements Made

| Feature | Before | Now |
|---------|--------|-----|
| Data Storage | Browser localStorage | MongoDB Database |
| Passwords | Plain text | Hashed with bcrypt |
| Authentication | Demo only | JWT tokens |
| Persistence | Session only | Permanent |
| Scale | Single browser | Multiple users |
| Security | None | Production-grade |
| Backend | None | Node.js Express API |

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api/auth
```

### Backend (server/.env)
```
MONGODB_URI=mongodb://localhost:27017/auth-app
PORT=5000
JWT_SECRET=your-secret-key
```

## Common Commands

```bash
# Terminal 1 - MongoDB
mongod

# Terminal 2 - Backend
cd server
npm run dev

# Terminal 3 - Frontend  
npm start

# MongoDB Shell (separate)
mongosh
use auth-app
db.users.find()
```

## Next Steps

### For Development:
- Add password reset functionality
- Add email verification
- Add user profile editing
- Add two-factor authentication

### For Deployment:
- Deploy backend to Heroku/Railway/Render
- Deploy frontend to Vercel/Netlify
- Use MongoDB Atlas (cloud MongoDB)
- Add HTTPS certificates

## Documentation Files

- 📖 [Main README](README.md) - Full project documentation
- 🗄️ [MongoDB Setup](MONGODB_SETUP.md) - Database setup guide
- 🖥️ [Server README](server/README.md) - Backend documentation
- 📋 [Project Structure](PROJECT_STRUCTURE.md) - File organization

## Need Help?

1. Check browser console (F12) for errors
2. Check terminal where backend is running
3. Verify all services are running
4. Check ports are available (3000, 5000, 27017)
5. Review the relevant documentation file

---

**All Set!** 🎉

Your app is now connected to MongoDB and ready for production!

Created: March 2024
Version: 1.0.0 with MongoDB
