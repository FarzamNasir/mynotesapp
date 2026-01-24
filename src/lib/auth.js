"use server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { getDb } from "@/app/db";

const SESSION_COOKIE = "session_user_id";

// Sign up a new user
export async function signUp(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  if (!name || !email || !password) {
    return { error: "All fields are required" };
  }

  const sql = getDb();

  // Check if email already exists
  const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
  if (existing.length > 0) {
    return { error: "Email already registered" };
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // Insert user
  const result = await sql`
    INSERT INTO users (name, email, password_hash) 
    VALUES (${name}, ${email}, ${passwordHash})
    RETURNING id
  `;

  // Set session cookie
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, result[0].id.toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });

  return { success: true };
}

// Sign in existing user
export async function signIn(formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return { error: "Email and password required" };
  }

  const sql = getDb();
  const users = await sql`SELECT id, password_hash FROM users WHERE email = ${email}`;

  if (users.length === 0) {
    return { error: "Invalid email or password" };
  }

  const user = users[0];
  const valid = await bcrypt.compare(password, user.password_hash);

  if (!valid) {
    return { error: "Invalid email or password" };
  }

  // Set session cookie
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, user.id.toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });

  return { success: true };
}

// Sign out
export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  return { success: true };
}

// Get current session user
export async function getSession() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(SESSION_COOKIE)?.value;

  if (!userId) {
    return null;
  }

  const sql = getDb();
  const users = await sql`SELECT id, name, email FROM users WHERE id = ${userId}`;

  return users[0] || null;
}