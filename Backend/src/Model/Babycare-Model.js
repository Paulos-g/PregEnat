import mongoose from "mongoose";

const babySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50,
  },
  sex: {
    type: String,
    required: true,
  },
  month: {
    type: String,
    required: true,
  },
  weight: {
    type: Number,
    required: true,
  },
  height: {
    type: Number,
    required: true,
  },
});

const BabyCare = mongoose.model("BabyCare", babySchema);

export default BabyCare;
