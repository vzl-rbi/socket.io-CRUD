import mongoose from "mongoose";
export const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected To DB successfully!!");
  } catch (error) {
    console.error("❌ DB connection failed:", error.message);
    process.exit(1);
  }
};

//another way
/*
const connectToDatabase =
  "MONGODB_URI";
export const connectToDb = async () => {
  await mongoose.connect(connectToDatabase);
  console.log("Connected To DB successfully!!");
};
*/
