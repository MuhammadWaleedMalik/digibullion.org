import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import SiteConfig from "@/models/SiteConfig";
import { verifyToken } from "@/lib/jwt";

async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return false;

  const decoded = verifyToken(token);
  return decoded && decoded.role === "admin";
}

export async function GET() {
  try {
    await connectDB();
    let config = await SiteConfig.findOne({ key: "main_contact" });
    if (!config) {
      config = await SiteConfig.create({
        key: "main_contact",
        email: "info@digibullion.com",
        phone: "+1 (555) 019-2834",
        address: "123 Financial District, New York, NY",
      });
    }
    return NextResponse.json({ config });
  } catch (error: any) {
    console.error("Fetch config error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch site config" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const { email, phone, address } = body;

    if (!email || !phone || !address) {
      return NextResponse.json({ error: "Email, Phone and Address are required" }, { status: 400 });
    }

    let config = await SiteConfig.findOneAndUpdate(
      { key: "main_contact" },
      { email, phone, address },
      { new: true, upsert: true }
    );

    return NextResponse.json({
      message: "Site configuration updated successfully",
      config,
    });
  } catch (error: any) {
    console.error("Update config error:", error);
    return NextResponse.json({ error: error.message || "Failed to update site config" }, { status: 500 });
  }
}
