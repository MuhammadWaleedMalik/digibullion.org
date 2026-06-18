import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { verifyToken } from "@/lib/jwt";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    // 1. Check if admin
    if (decoded.role === "admin") {
      const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase().trim();
      return NextResponse.json({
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
    }

    // 2. Fetch User from DB
    await connectDB();
    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({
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
  } catch (error) {
    console.error("Auth verification error:", error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
