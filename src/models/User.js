// מודל משתמש בסיסי: אימייל ייחודי וסיסמה שמורה כהאש

import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

// פונקציה סטטית ליצירת האש מסיסמה רגילה
userSchema.statics.hashPassword = async function (plain) {
  if (!plain || plain.length < 6) {
    throw new Error("Password must be at least 6 chars");
  }
  return bcrypt.hash(plain, 10);
};

// מתודה המאפשרת לבדוק סיסמה מול ההאש השמור
userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

export const User = mongoose.model("User", userSchema);
