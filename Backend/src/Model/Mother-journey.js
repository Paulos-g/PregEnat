import mongoose from "mongoose";

const motherSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    method: {
      type: String,
      enum: ["Last Period", "Conception Date", "Due Date"],
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    cycleLength: {
      type: Number,
      min: 20,
      max: 45,
      default: 28,
    },
  },
  {
    timestamps: true,
  },
);

const Mother = mongoose.model("Mother", motherSchema);

export default Mother;
