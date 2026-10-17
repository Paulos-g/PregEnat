import mongoose from "mongoose";

// The blue print
const Userschema = mongoose.Schema(
  {
    firstname: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      minlength: 8,
    },
    googleId: {
      type: String,
    },
    onboardingCompleted: {
      type: Boolean,
      default: false,
    },
    journey: {
      type: String,
      enum: ["child", "mother"],
      default: null,
    },
    role: {
      type: String,
      enum: ["guest", "admin"],
      default: "guest",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", Userschema);

export default User;
