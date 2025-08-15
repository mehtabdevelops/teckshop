import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

/**
 * GET: Returns all products in the database.
 * POST: Creates a new product (admin only).
 */
export async function GET() {
  await dbConnect();
  const products = await Product.find().lean();
  return NextResponse.json(products);
}

export async function POST(req) {
  // Check if the user has admin privileges
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await dbConnect();
  const body = await req.json();
  const created = await Product.create(body);
  return NextResponse.json(created, { status: 201 });
}