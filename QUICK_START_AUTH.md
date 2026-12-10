# 🚀 Quick Start - Authentication System

## ⚡ Fast Testing Guide

### Option 1: Login with Demo Account (Fastest)
1. Open http://localhost:3001
2. Use these credentials:
   ```
   Email: demo@tamilglish.com
   Password: demo123
   ```
3. Click **Login**
4. ✅ Done! You're in!

### Option 2: Create New Account
1. Open http://localhost:3001
2. Click **"Don't have an account? Register"**
3. Fill the form:
   ```
   Name: Your Name (optional)
   Email: your@email.com
   Password: ******* (min 6 characters)
   ```
4. Click **Create Account**
5. ✅ Automatically logged in!

## 🎯 What You Can Test

### ✅ Registration
- Try creating a new account
- Try registering with same email (should fail)
- Try password < 6 characters (should fail)
- Try invalid email format (should fail)

### ✅ Login
- Login with demo account
- Login with your registered account
- Try wrong password (should fail)
- Try non-existent email (should fail)

### ✅ Session Persistence
- Login and refresh the page
- Check if you stay logged in
- Close browser and reopen
- Should still be logged in

### ✅ Logout
- Click logout button (X in top right)
- Confirm logout
- Check if redirected to login screen
- Try accessing app (should redirect to login)

## 🔧 Behind the Scenes

### What Happens on Registration:
```
1. You enter email + password
2. Frontend sends POST to /api/auth/register
3. Backend validates input
4. Password is hashed with bcrypt
5. User is created in memory
6. JWT token is generated
7. Token + user data saved to localStorage
8. You're logged in!
```

### What Happens on Login:
```
1. You enter email + password
2. Frontend sends POST to /api/auth/login
3. Backend finds user by email
4. Password is compared with stored hash
5. If valid, JWT token is generated
6. Token + user data returned
7. Saved to localStorage
8. You're logged in!
```

## 🧪 API Testing (Advanced)

### Test Registration API
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "name": "Test User"
  }'
```

### Test Login API
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@tamilglish.com",
    "password": "demo123"
  }'
```

## 💾 Where Data is Stored

### Backend (Server)
- **Location:** Memory (RAM)
- **Users:** Stored in Map object
- **Lifetime:** Until server restarts
- **Demo User:** Always available

### Frontend (Browser)
- **Location:** localStorage
- **Keys:**
  - `auth_token` - JWT authentication token
  - `user_data` - User info (email, name)
  - `course_data` - Your course progress
- **Lifetime:** Until logout or clear storage

## 🔐 Security Check

### ✅ What's Secure
- Passwords are hashed (bcrypt)
- JWT tokens for authentication
- Input validation on frontend & backend
- Secure token storage
- Environment variables for secrets

### ⚠️ Current Limitations
- Users stored in memory (not persistent)
- No email verification
- No password reset
- No rate limiting
- No database

## 📸 UI Flow

### Login Screen
```
┌──────────────────────────────┐
│      TamilGlish Premium      │
│                              │
│  ┌────────────────────────┐  │
│  │  Continue with Google  │  │
│  └────────────────────────┘  │
│                              │
│        ── or email ──        │
│                              │
│  ┌────────────────────────┐  │
│  │  Email address         │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │  Password              │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │      Login →           │  │
│  └────────────────────────┘  │
│                              │
│  Don't have account? Register│
│                              │
│  Demo: demo@tamilglish.com   │
│  Password: demo123           │
└──────────────────────────────┘
```

### Registration Screen
```
┌──────────────────────────────┐
│      TamilGlish Premium      │
│      Create your account     │
│                              │
│  ┌────────────────────────┐  │
│  │  Full Name (optional)  │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │  Email address         │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │  Password (min 6)      │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │  Create Account →      │  │
│  └────────────────────────┘  │
│                              │
│  Already have account? Login │
└──────────────────────────────┘
```

## 🎓 Learning Resources

### Files to Study
1. **src/lib/auth.ts** - Authentication logic
2. **src/app/api/auth/*/route.ts** - API endpoints
3. **src/app/page.tsx** - Frontend integration

### Key Concepts Used
- **bcrypt** - Password hashing
- **JWT** - JSON Web Tokens
- **localStorage** - Client-side storage
- **Next.js API Routes** - Backend endpoints
- **React Hooks** - useState, useEffect

## 🐛 Troubleshooting

### "Invalid email or password"
- Check email spelling
- Check password (case-sensitive)
- Ensure account exists

### "User already exists"
- Email already registered
- Use different email
- Or login instead

### Not staying logged in
- Check localStorage in browser DevTools
- Look for `auth_token` and `user_data`
- Clear cache and try again

### Server not responding
- Check server is running (npm run dev)
- Check http://localhost:3001
- Look for errors in terminal

## 📞 Quick Reference

| Action | Endpoint | Method |
|--------|----------|--------|
| Register | `/api/auth/register` | POST |
| Login | `/api/auth/login` | POST |

| Field | Validation |
|-------|------------|
| Email | Must be valid email format |
| Password | Minimum 6 characters |
| Name | Optional |

| Status Code | Meaning |
|-------------|---------|
| 200 | Login successful |
| 201 | Registration successful |
| 400 | Invalid input |
| 401 | Invalid credentials |
| 409 | User already exists |
| 500 | Server error |

---

**🎉 That's it! You're ready to test the authentication system!**

**Quick Test:** http://localhost:3001  
**Demo Login:** demo@tamilglish.com / demo123
