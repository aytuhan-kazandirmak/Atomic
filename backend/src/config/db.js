import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log("MONGODB CONNECTED SUCCESSFULY!");
  } catch (error) {
    console.log("Error connectting to mongodb", error);
    process.exit(1);
  }
};
