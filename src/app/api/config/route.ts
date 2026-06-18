import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import SiteConfig from "@/models/SiteConfig";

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
    console.error("Fetch public config error:", error);
    return NextResponse.json({ error: "Failed to fetch site configurations" }, { status: 500 });
  }
}
