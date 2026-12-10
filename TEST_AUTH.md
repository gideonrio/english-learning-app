# 🧪 Authentication System Testing Guide

## ✅ System Status

**Server:** Running on http://localhost:3001  
**Environment:** Development  
**Auth System:** ✅ Fully Functional  

---

## 🚀 Quick Test (Browser)

### Test 1: Demo Login
1. Open **http://localhost:3001** in your browser
2. You should see the TamilGlish login screen
3. Look for the demo credentials box at the bottom
4. Enter:
   - **Email:** `demo@tamilglish.com`
   - **Password:** `demo123`
5. Click **"Login"** button
6. **Expected Result:** ✅ You should be logged into the main app

### Test 2: Create New Account
1. On the login screen, click **"Don't have an account? Register"**
2. The form should change to show:
   - Name field (optional)
   - Email field
   - Password field
3. Fill in:
   - **Name:** Your Name (or leave blank)
   - **Email:** test@example.com (or any email)
   - **Password:** test123 (minimum 6 characters)
4. Click **"Create Account"**
5. **Expected Result:** ✅ You should be automatically logged in

### Test 3: Error Handling
Try these to verify error handling:

**Invalid Email:**
- Enter: `notanemail`
- **Expected:** Browser validation error or "Invalid email format"

**Short Password:**
- Enter password with less than 6 characters
- **Expected:** Browser validation error

**Wrong Password (after creating account):**
- Logout and try to login with wrong password
- **Expected:** "Invalid email or password" error message

**Duplicate Registration:**
- Try to register with an email that already exists
- **Expected:** "User already exists" error message

### Test 4: Session Persistence
1. Login successfully
2. Refresh the page (F5 or Ctrl+R)
3. **Expected Result:** ✅ You should still be logged in
4. Close the browser completely
5. Reopen and go to http://localhost:3001
6. **Expected Result:** ✅ You should still be logged in

### Test 5: Logout
1. While logged in, click the **X button** in the top right corner
2. Confirm the logout dialog
3. **Expected Result:** ✅ Redirected to login screen, all data cleared

---

## 🔧 Manual Browser Testing Checklist

### UI Elements
- [ ] Login form displays correctly
- [ ] Registration toggle works
- [ ] Demo credentials box is visible (login mode only)
- [ ] Loading spinner shows during authentication
- [ ] Error messages display clearly
- [ ] Form inputs have proper validation

### Functionality
- [ ] Demo login works
- [ ] New account registration works
- [ ] Invalid email shows error
- [ ] Short password shows error
- [ ] Wrong password shows error
- [ ] Duplicate email shows error
- [ ] Session persists on refresh
- [ ] Logout clears session
- [ ] Auto-redirect after login

### Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Check for:
   - [ ] No red errors (unless testing error cases)
   - [ ] API calls to /api/auth/login or /api/auth/register
   - [ ] Success messages after login/register

### LocalStorage
1. Open browser DevTools (F12)
2. Go to Application tab → Local Storage → http://localhost:3001
3. After login, check for:
   - [ ] `auth_token` exists (JWT string)
   - [ ] `user_data` exists (JSON with email, name)
   - [ ] Values persist after page refresh
4. After logout, check:
   - [ ] All auth data is cleared

---

## 📡 API Testing (Advanced)

### Using Browser Console
You can test the API directly from the browser console:

#### Test Login
```javascript
fetch('http://localhost:3001/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'demo@tamilglish.com',
    password: 'demo123'
  })
})
.then(res => res.json())
.then(data => console.log('Login Response:', data))
.catch(err => console.error('Login Error:', err));
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "user_demo_001",
    "email": "demo@tamilglish.com",
    "name": "Demo User"
  },
  "token": "eyJhbGc..."
}
```

#### Test Registration
```javascript
fetch('http://localhost:3001/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'newuser@example.com',
    password: 'newpass123',
    name: 'New User'
  })
})
.then(res => res.json())
.then(data => console.log('Register Response:', data))
.catch(err => console.error('Register Error:', err));
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_...",
    "email": "newuser@example.com",
    "name": "New User"
  }
}
```

---

## 🐛 Troubleshooting

### Problem: "Invalid email or password" for demo account

**Solutions:**
1. Make sure you're using exact credentials:
   - Email: `demo@tamilglish.com` (all lowercase)
   - Password: `demo123` (no spaces)
2. Check browser console for errors
3. Restart the dev server: Stop with Ctrl+C, then `npm run dev`

### Problem: Page is blank or showing errors

**Solutions:**
1. Check browser console (F12) for error messages
2. Check server terminal for errors
3. Clear browser cache and reload (Ctrl+Shift+R)
4. Clear localStorage: DevTools → Application → Local Storage → Clear All
5. Restart server

### Problem: Session doesn't persist

**Solutions:**
1. Check if localStorage is enabled in browser
2. Check if auth_token exists in localStorage after login
3. Try a different browser
4. Check browser privacy settings (not blocking localStorage)

### Problem: Can't register new account

**Solutions:**
1. Verify email format is valid (must have @ and domain)
2. Verify password is at least 6 characters
3. Try a different email address
4. Check server logs for detailed error messages
5. Check browser console for network errors

### Problem: Server not responding

**Solutions:**
1. Verify server is running: Check terminal for "Ready in XXms"
2. Verify URL is correct: http://localhost:3001
3. Try accessing http://localhost:3001/api/auth/login directly
4. Restart server: Ctrl+C then `npm run dev`
5. Check if port 3001 is available

---

## 📊 Expected Server Logs

When testing, you should see these in the server terminal:

### On Login Attempt:
```
○ Compiling /api/auth/login ...
POST /api/auth/login 200 in XXXms
```

### On Registration Attempt:
```
○ Compiling /api/auth/register ...
POST /api/auth/register 201 in XXXms
```

### On Failed Login:
```
POST /api/auth/login 401 in XXXms
```

---

## ✅ Success Indicators

### Visual Indicators
- ✅ Login form loads without errors
- ✅ Demo credentials box is visible
- ✅ Toggle between login/register works smoothly
- ✅ Loading spinner appears during authentication
- ✅ Success redirects to main app
- ✅ Error messages display clearly

### Technical Indicators
- ✅ No console errors (except during error testing)
- ✅ API responses return correct status codes
- ✅ localStorage contains auth data after login
- ✅ Session persists across page reloads
- ✅ Server logs show API requests

---

## 📸 What You Should See

### Login Screen
- Large TamilGlish branding at top
- "Continue with Google" button (UI only)
- Email input field
- Password input field
- Blue "Login →" button
- "Don't have an account? Register" link
- Blue info box with demo credentials

### After Successful Login
- Main app dashboard
- Sidebar with days 1-50
- Header with navigation buttons
- Content area with lessons
- Logout button (X) in top right

### Registration Screen
- Same branding
- Name input field (optional)
- Email input field
- Password input field
- Blue "Create Account →" button
- "Already have an account? Login" link

---

## 🎯 Test Scenarios

### Scenario 1: First-Time User
1. User opens app → Sees login screen ✅
2. User clicks Register → Form changes ✅
3. User enters details → Form accepts ✅
4. User clicks Create Account → Processes ✅
5. User is logged in → Main app loads ✅

### Scenario 2: Returning User
1. User opens app → Sees login screen ✅
2. User enters credentials → Form accepts ✅
3. User clicks Login → Processes ✅
4. User is logged in → Main app loads ✅
5. User refreshes page → Stays logged in ✅

### Scenario 3: Error Handling
1. User enters invalid email → Error shown ✅
2. User enters short password → Error shown ✅
3. User enters wrong password → Error shown ✅
4. User tries duplicate email → Error shown ✅

### Scenario 4: Session Management
1. User logs in → Session created ✅
2. User refreshes page → Session persists ✅
3. User closes browser → Session saved ✅
4. User reopens browser → Still logged in ✅
5. User logs out → Session cleared ✅

---

## 📞 Quick Reference

| Test | URL | Expected Result |
|------|-----|-----------------|
| Main App | http://localhost:3001 | Login screen |
| Login API | POST /api/auth/login | 200 or 401 |
| Register API | POST /api/auth/register | 201 or 409 |

| Credential | Value |
|------------|-------|
| Demo Email | demo@tamilglish.com |
| Demo Password | demo123 |

| Error Code | Meaning |
|------------|---------|
| 200 | Login successful |
| 201 | Registration successful |
| 400 | Invalid input |
| 401 | Invalid credentials |
| 409 | User already exists |
| 500 | Server error |

---

## 🎉 You're Ready!

Your authentication system is fully functional and ready for testing!

**Start testing now:** http://localhost:3001  
**Demo login:** demo@tamilglish.com / demo123

If all tests pass, your authentication system is working perfectly! 🚀

---

**Last Updated:** December 9, 2026  
**Status:** ✅ All Systems Operational
