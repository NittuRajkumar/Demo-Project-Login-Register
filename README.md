# Auth App - Login & Register

A complete React application with login and register functionality. This app includes authentication, form validation, and a protected dashboard.

## Features

✅ **User Registration** - Create a new account with validation
✅ **User Login** - Secure login with credentials
✅ **Protected Routes** - Dashboard is protected and requires authentication
✅ **Password Toggle** - Show/hide password functionality
✅ **Form Validation** - Real-time validation for all forms
✅ **Local Storage** - User data persists in browser storage
✅ **Responsive Design** - Works on desktop and mobile devices
✅ **Modern UI** - Beautiful gradient design with smooth animations

## Project Structure

```
demo/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── Dashboard.css
│   │   └── ProtectedRoute.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── LoginPage.css
│   │   ├── RegisterPage.js
│   │   └── RegisterPage.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation & Setup

### 1. Navigate to the project directory
```bash
cd demo
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Demo Credentials

Test the app with these credentials:
- **Email:** demo@example.com
- **Password:** demo123

## How to Use

### Register a New Account
1. Click "Register here" on the login page or navigate to `/register`
2. Fill in your full name, email, and password
3. Confirm your password
4. Click "Create Account"
5. You'll be automatically logged in and redirected to the dashboard

### Login
1. Enter your registered email address
2. Enter your password
3. Click "Login"
4. On successful login, you'll be redirected to the dashboard

### Logout
1. Click the "Logout" button on the dashboard
2. You'll be redirected back to the login page

## Authentication Flow

1. **Registration** → User data is saved to localStorage
2. **Login** → Credentials are verified against stored data
3. **Protected Routes** → Dashboard requires authentication
4. **Logout** → User session is cleared

## Validation Rules

### Registration Form
- ✓ Full name is required
- ✓ Valid email format required
- ✓ Password minimum 6 characters
- ✓ Password confirmation must match
- ✓ Duplicate emails are not allowed

### Login Form
- ✓ Email and password are required
- ✓ Must match registered credentials

## Technologies Used

- React 18.2
- React Router 6
- CSS3 with Flexbox & Grid
- Font Awesome Icons
- localStorage API

## Browser Support

- Chrome
- Firefox
- Safari
- Edge

## Notes

⚠️ **Debug Mode:** Demo credentials are displayed on the login page for testing purposes.

⚠️ **Security:** Passwords are stored in localStorage for demo purposes. In production, use proper backend authentication with encrypted passwords.

## Available Scripts

### `npm start`
Runs the app in development mode

### `npm build`
Builds the app for production

### `npm test`
Runs the test suite

## Future Enhancements

- [ ] Backend API integration
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Profile editing
- [ ] Password change functionality
- [ ] Remember me checkbox
- [ ] Social login (Google, GitHub)

## License

This project is open source and available for educational purposes.

## Support

If you encounter any issues, please check the browser console for error messages.
