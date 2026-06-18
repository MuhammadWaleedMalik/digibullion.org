import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: "user" | "admin";
  packageStatus: "none" | "basic" | "standard" | "premium";
  isSeized: boolean;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true },
    description: { type: String, default: "" },
    experience: { type: String, default: "" },
    age: { type: Number, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    packageStatus: {
      type: String,
      enum: ["none", "basic", "standard", "premium"],
      default: "none",
    },
    isSeized: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
