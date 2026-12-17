import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISiteConfig extends Document {
  key: string; // e.g. "main_contact"
  email: string;
  phone: string;
  address: string;
  updatedAt: Date;
}

const SiteConfigSchema = new Schema<ISiteConfig>(
  {
    key: { type: String, required: true, unique: true, default: "main_contact" },
    email: { type: String, required: true, default: "contact@digibullion.invalid" },
    phone: { type: String, required: true, default: "12345678" },
    address: { type: String, required: true, default: "123 Financial District, New York, NY" },
  },
  { timestamps: true }
);

const SiteConfig: Model<ISiteConfig> =
  mongoose.models.SiteConfig || mongoose.model<ISiteConfig>("SiteConfig", SiteConfigSchema);

export default SiteConfig;
