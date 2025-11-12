import mongoose from "mongoose";

// פונקציה שמבצעת חיבור למסד הנתונים
export async function connectDB(mongoUri) {
  if (!mongoUri) {
    throw new Error("MONGO_URI is missing");
  }

  // חיבור בסיסי
  await mongoose.connect(mongoUri);
  console.log("✅ MongoDB connected");
}
