import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { Types } from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

/**
 * Handles operations on a single product by its ID.  Validates the ID,
 * returns 404 if not found, and enforces admin privileges for updates
 * and deletions.
 */
export async function GET(_req, { params }) {
  await dbConnect();
  if (!Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const doc = await Product.findById(params.id).lean();
  if (!doc) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(doc);
}

export async function PUT(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await dbConnect();
  const updates = await req.json();
  const updated = await Product.findByIdAndUpdate(params.id, updates, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await dbConnect();
  await Product.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}