import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Checkout from "@/models/Checkout";
import { verifyToken } from "@/lib/jwt";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Please log in to purchase a package" }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== "user") {
      return NextResponse.json({ error: "Unauthorized. Standard users only." }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const { packageName } = body;

    if (typeof packageName !== "string" || !packageName) {
      return NextResponse.json({ error: "Choose a valid package" }, { status: 400 });
    }

    const validPackages = ["basic", "standard", "premium"];
    if (!validPackages.includes(packageName)) {
      return NextResponse.json({ error: "Invalid package selected" }, { status: 400 });
    }


    // Fetch user
    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Save Checkout record
    const checkoutRecord = await Checkout.create({
      userId: user._id,
      userEmail: user.email,
      packageName,
      amount: 0
    });

    // Update user's package status
    user.packageStatus = packageName as any;
    user.isSeized = false; // Reset seized status upon new purchase
    await user.save();

    return NextResponse.json(
      {
        message: "Payment processed successfully (Testing Mode)",
        checkout: checkoutRecord,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          fullName: user.fullName,
          packageStatus: user.packageStatus,
          isSeized: user.isSeized,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Checkout processing error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during checkout" },
      { status: 500 }
    );
  }
}
