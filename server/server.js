require("dotenv").config();   // must be first: loads the .env values
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();                  // connect to MongoDB

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hostel Complaint API is running");
});

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/complaints", require("./routes/complaintRoutes"));

// Unknown route -> clean 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Central error handler (must have 4 parameters)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});