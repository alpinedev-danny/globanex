import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import UserModel from "@/models/User";

// IMPORTANT: Delete this file or restrict access after the first admin is created!
// This is simply a utility to bootstrap the database.
export async function GET() {
  try {
    await dbConnect();
    
    // Check if an admin already exists to prevent open registration
    const existingAdmin = await UserModel.findOne();
    if (existingAdmin) {
      return NextResponse.json({ error: "Admin already exists. Setup disabled." }, { status: 403 });
    }

    const hashedPassword = await bcrypt.hash("password123", 10);
    
    const user = await UserModel.create({
      username: "admin",
      password: hashedPassword,
    });

    return NextResponse.json({ 
      success: true, 
      message: "Admin created successfully!", 
      user: { username: user.username }
    });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to setup admin" }, { status: 500 });
  }
}
