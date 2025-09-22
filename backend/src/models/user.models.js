import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    _id: {
      type: String,        // Clerk user ID
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true,         // remove spaces
      minlength: 2,
      maxlength: 100
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,    // ensures uniqueness (case-insensitive)
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
    },
    mobileNo: {
      type: String,
      unique: true,
      sparse: true,       // allows nulls but keeps uniqueness
      trim: true,
      match: [/^\+?[0-9]{7,15}$/, "Invalid phone number"] // e.g. +919876543210
    },
    imageUrl: {
      type: String,
      default: "https://www.gravatar.com/avatar/?d=mp" // fallback avatar
    },
    role: {
      type: String,
      enum: ["student", "instructor", "admin"],
      default: "student"
    },
    enrolledCourses: [
      {
        type: Schema.Types.ObjectId,
        ref: "Course"
      }
    ]
  },
  {
    timestamps: true // auto adds createdAt & updatedAt
  }
);

// // Compound index for quick lookup
// userSchema.index({ email: 1, mobileNo: 1 });

export const User = mongoose.model("User", userSchema);
