import mongoose from "mongoose";

const motherSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    calculationMethod: {
      type: String,
      enum: ["LMP", "CONCEPTION"],
      required: true,
    },

    originalDate: {
      type: Date,
      required: true,
    },

    estimatedDueDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Mother = mongoose.model("Mother", motherSchema);

export default Mother;
