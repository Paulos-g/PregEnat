import mongoose from "mongoose";
// import "dotenv/config";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo is connected succesfully");
  } catch (error) {
    console.error(error, "Error connecting db");
    // throw error;
  }
};
export default connectDB;
