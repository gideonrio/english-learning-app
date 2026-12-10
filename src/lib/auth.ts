import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'tamilglish-secret-key-change-in-production';

export interface User {
  id: string;
  email: string;
  password: string;
  name?: string;
  createdAt: string;
}

export interface UserResponse {
  id: string;
  email: string;
  name?: string;
}

// In a production app, this would be a database
// For now, we'll use a simple in-memory store
const users: Map<string, User> = new Map();

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

export function generateToken(userId: string, email: string): string {
  return jwt.sign(
    { userId, email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
  } catch {
    return null;
  }
}

export async function createUser(email: string, password: string, name?: string): Promise<UserResponse> {
  // Check if user already exists
  if (users.has(email)) {
    throw new Error('User already exists');
  }

  const hashedPassword = await hashPassword(password);
  const user: User = {
    id: generateUserId(),
    email,
    password: hashedPassword,
    name,
    createdAt: new Date().toISOString(),
  };

  users.set(email, user);
  
  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}

export async function loginUser(email: string, password: string): Promise<{ user: UserResponse; token: string }> {
  // Ensure users are initialized before attempting login
  await initializeDemoUser();
  
  console.log(`🔍 Login attempt for: ${email}`);
  console.log(`📊 Total users in system: ${users.size}`);
  console.log(`📋 Available users:`, Array.from(users.keys()));
  
  const user = users.get(email);
  
  if (!user) {
    console.log(`❌ Login failed: User not found for email: ${email}`);
    throw new Error('Invalid email or password');
  }

  console.log(`✅ User found: ${email}`);
  console.log(`🔑 Stored password hash length: ${user.password.length}`);
  
  const isValidPassword = await comparePassword(password, user.password);
  
  console.log(`🔐 Password comparison result: ${isValidPassword}`);
  
  if (!isValidPassword) {
    console.log(`❌ Login failed: Invalid password for email: ${email}`);
    throw new Error('Invalid email or password');
  }

  console.log(`✅ Login successful for: ${email}`);
  const token = generateToken(user.id, user.email);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  };
}

export function getUserByEmail(email: string): UserResponse | null {
  const user = users.get(email);
  if (!user) return null;
  
  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}

function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

// Initialize with demo and admin users for testing
let initializationPromise: Promise<void> | null = null;

async function initializeDemoUser() {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    try {
      // Demo user
      const demoPassword = await hashPassword('demo123');
      users.set('demo@tamilglish.com', {
        id: 'user_demo_001',
        email: 'demo@tamilglish.com',
        password: demoPassword,
        name: 'Demo User',
        createdAt: new Date().toISOString(),
      });
      
      // Admin user
      const adminPassword = await hashPassword('Gideon@2K');
      users.set('gideon22rio@gmail.com', {
        id: 'user_admin_001',
        email: 'gideon22rio@gmail.com',
        password: adminPassword,
        name: 'Gideon',
        createdAt: new Date().toISOString(),
      });
      
      console.log('✅ Demo user initialized: demo@tamilglish.com / demo123');
      console.log('✅ Admin user initialized: gideon22rio@gmail.com / Gideon@2K');
      console.log(`📊 Total users in system: ${users.size}`);
    } catch (error) {
      console.error('❌ Failed to initialize users:', error);
      throw error;
    }
  })();

  return initializationPromise;
}

// Initialize immediately
initializeDemoUser().catch(console.error);
