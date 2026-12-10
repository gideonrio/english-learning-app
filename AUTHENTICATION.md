# TamilGlish Authentication System

## Overview
The TamilGlish app now includes a complete backend authentication system with user registration and login functionality.

## Features

### 1. User Registration
- Email-based registration
- Password hashing using bcryptjs
- Optional name field
- Email validation
- Password strength validation (minimum 6 characters)
- Duplicate email prevention

### 2. User Login
- Email and password authentication
- JWT token generation
- Secure password comparison
- Session persistence using localStorage

### 3. Demo Account
For testing purposes, a demo account is pre-configured:
- **Email:** demo@tamilglish.com
- **Password:** demo123

## API Endpoints

### Register
- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "name": "User Name" // optional
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "user": {
      "id": "user_xxx",
      "email": "user@example.com",
      "name": "User Name"
    }
  }
  ```

### Login
- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "user": {
      "id": "user_xxx",
      "email": "user@example.com",
      "name": "User Name"
    },
    "token": "jwt_token_here"
  }
  ```

## Security Features

1. **Password Hashing:** All passwords are hashed using bcryptjs with salt rounds of 10
2. **JWT Tokens:** Secure token-based authentication with 7-day expiration
3. **Input Validation:** Email format and password length validation
4. **Error Handling:** Proper error messages without exposing sensitive information

## User Flow

### Registration Flow
1. User clicks "Don't have an account? Register"
2. Fills in name (optional), email, and password
3. Submits the form
4. Backend validates input and creates user
5. User is automatically logged in with JWT token
6. Session is saved to localStorage

### Login Flow
1. User enters email and password
2. Submits the form
3. Backend validates credentials
4. JWT token is generated and returned
5. User data and token are saved to localStorage
6. User is redirected to main app

### Logout Flow
1. User clicks logout button
2. Confirmation dialog appears
3. localStorage is cleared (auth_token, user_data, course_data)
4. Page reloads and shows login screen

## Storage

### Current Implementation
- **In-Memory Storage:** User data is currently stored in memory (Map object)
- **Session Storage:** Auth tokens and user info stored in browser localStorage

### Future Enhancements
For production deployment, consider:
- Database integration (MongoDB, PostgreSQL, etc.)
- Redis for session management
- OAuth integration (Google, Facebook)
- Password reset functionality
- Email verification
- Two-factor authentication

## Environment Variables

Create a `.env.local` file with:
```
JWT_SECRET=your-secure-random-string-here
```

**Important:** Change the JWT_SECRET to a secure random string in production.

## Testing

### Test with Demo Account
1. Navigate to login page
2. Click the demo credentials info box
3. Use:
   - Email: demo@tamilglish.com
   - Password: demo123

### Test Registration
1. Click "Don't have an account? Register"
2. Enter a new email and password (min 6 characters)
3. Submit and verify login

## Files Created/Modified

### New Files
- `src/lib/auth.ts` - Authentication utilities and user management
- `src/app/api/auth/register/route.ts` - Registration API endpoint
- `src/app/api/auth/login/route.ts` - Login API endpoint
- `.env.local` - Environment variables (not committed)
- `.env.example` - Environment variables template
- `AUTHENTICATION.md` - This documentation

### Modified Files
- `src/app/page.tsx` - Updated login UI and authentication logic
- `package.json` - Added bcryptjs and jsonwebtoken dependencies

## Dependencies Added
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT token generation/verification
- `@types/bcryptjs` - TypeScript types
- `@types/jsonwebtoken` - TypeScript types

## Known Limitations
- Users are stored in memory (resets on server restart)
- No password reset functionality
- No email verification
- No rate limiting
- No OAuth providers (Google button is UI only)

## Next Steps for Production
1. Integrate a database (MongoDB/PostgreSQL)
2. Add email verification
3. Implement password reset
4. Add OAuth providers
5. Implement rate limiting
6. Add refresh tokens
7. Add user profile management
8. Add session management
