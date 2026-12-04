require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const exists = await User.findOne({ email: "admin@hostel.com" });
  if (exists) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashedPassword = await bcrypt.hash("admin123", 10);
  await User.create({
    name: "Hostel Admin",
    email: "admin@hostel.com",
    password: hashedPassword,
    role: "admin",
  });

  console.log("Admin created: admin@hostel.com / admin123");
  process.exit();
};

createAdmin();