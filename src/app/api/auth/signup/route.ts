import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, password, fullName, description, experience, age } = body;

    // Basic validation
    if (!name || !email || !password || !fullName || !age) {
      return NextResponse.json(
        { error: "Please fill in all required fields (name, email, password, fullName, age)" },
        { status: 400 }
      );
    }

    const emailLower = email.toLowerCase().trim();

    // Check if email matches admin email
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase().trim();
    if (emailLower === adminEmail) {
      return NextResponse.json(
        { error: "This email address is reserved for system administration." },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: emailLower });
    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const newUser = await User.create({
      name: name.trim(),
      email: emailLower,
      password: hashedPassword,
      fullName: fullName.trim(),
      description: description || "",
      experience: experience || "",
      age: Number(age),
      role: "user",
      packageStatus: "none",
      isSeized: false,
    });

    // Return success without password
    const userResponse = {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      fullName: newUser.fullName,
      description: newUser.description,
      experience: newUser.experience,
      age: newUser.age,
      role: newUser.role,
      packageStatus: newUser.packageStatus,
      isSeized: newUser.isSeized,
    };

    return NextResponse.json(
      { message: "User registered successfully", user: userResponse },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during registration" },
      { status: 500 }
    );
  }
}
