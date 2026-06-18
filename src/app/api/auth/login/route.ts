import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/jwt";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Please provide email and password" },
        { status: 400 }
      );
    }

    const emailLower = email.toLowerCase().trim();

    // 1. Check if matches admin email from env
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD || "admin@123456";

    if (emailLower === adminEmail) {
      if (password === adminPassword) {
        // Sign Admin Token
        const token = signToken({
          userId: "admin_id",
          email: adminEmail,
          role: "admin",
        });

        const response = NextResponse.json({
          message: "Admin logged in successfully",
          user: {
            _id: "admin_id",
            name: "Administrator",
            email: adminEmail,
            fullName: "System Admin",
            role: "admin",
            packageStatus: "none",
            isSeized: false,
          },
        });

        // Set Cookie
        response.cookies.set({
          name: "token",
          value: token,
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60, // 7 days
          path: "/",
        });

        return response;
      } else {
        return NextResponse.json(
          { error: "Invalid admin password" },
          { status: 401 }
        );
      }
    }

    // 2. Otherwise check normal user
    const user = await User.findOne({ email: emailLower });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.password || "");
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Sign User Token
    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role || "user",
    });

    const response = NextResponse.json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        description: user.description,
        experience: user.experience,
        age: user.age,
        role: user.role,
        packageStatus: user.packageStatus,
        isSeized: user.isSeized,
      },
    });

    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during login" },
      { status: 500 }
    );
  }
}
