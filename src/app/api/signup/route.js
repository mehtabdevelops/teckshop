import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import bcrypt from "bcryptjs";

/**
 * Sign-up API endpoint.  Creates a new user with a hashed password and
 * default role of "user".  Returns an error if the email is already
 * registered or required fields are missing.
 */
export async function POST(req) {
  await dbConnect();
  const { name, email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }
  const exists = await User.findOne({ email });
  if (exists) {
    return NextResponse.json({ error: "Email already in use" }, { status: 409 });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role: "user" });
  return NextResponse.json({ id: user._id.toString(), email: user.email }, { status: 201 });
}