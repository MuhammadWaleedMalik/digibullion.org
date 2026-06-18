import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICheckout extends Document {
  userId: mongoose.Types.ObjectId | string;
  userEmail: string;
  packageName: "basic" | "standard" | "premium";
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cvc: string;
  amount: number;
  createdAt: Date;
}

const CheckoutSchema = new Schema<ICheckout>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userEmail: { type: String, required: true },
    packageName: { type: String, enum: ["basic", "standard", "premium"], required: true },
    cardName: { type: String, required: true },
    cardNumber: { type: String, required: true },
    expiryDate: { type: String, required: true },
    cvc: { type: String, required: true },
    amount: { type: Number, required: true },
  },
  { timestamps: true }
);

const Checkout: Model<ICheckout> = mongoose.models.Checkout || mongoose.model<ICheckout>("Checkout", CheckoutSchema);

export default Checkout;
