const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  getStats,
  updateComplaint,
  deleteComplaint,
} = require("../controllers/complaintController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, createComplaint);
router.get("/", protect, adminOnly, getAllComplaints);

router.get("/my", protect, getMyComplaints);
router.get("/stats", protect, adminOnly, getStats);

router.put("/:id", protect, adminOnly, updateComplaint);
router.delete("/:id", protect, deleteComplaint);

module.exports = router;