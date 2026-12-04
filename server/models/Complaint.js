const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
       title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    category: {
      type: String,
      enum: ["Food", "Water Supply", "Electricity", "Cleanliness", "Maintenance", "Internet", "Other"],
      required: true,
    },
       description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
        adminRemark: {
      type: String,
      default: "",
      trim: true,
      maxlength: [300, "Remark cannot exceed 300 characters"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", complaintSchema);