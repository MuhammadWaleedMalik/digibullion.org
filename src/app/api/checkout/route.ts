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
    const { packageName, cardName, cardNumber, expiryDate, cvc } = body;

    if (!packageName || !cardName || !cardNumber || !expiryDate || !cvc) {
      return NextResponse.json(
        { error: "Please fill in all card details and select a package" },
        { status: 400 }
      );
    }

    const validPackages = ["basic", "standard", "premium"];
    if (!validPackages.includes(packageName)) {
      return NextResponse.json({ error: "Invalid package selected" }, { status: 400 });
    }

    // Determine amount
    let amount = 19;
    if (packageName === "standard") amount = 49;
    if (packageName === "premium") amount = 99;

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
      cardName,
      cardNumber, // Mock/Testing - store as is
      expiryDate,
      cvc,
      amount,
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
