const Complaint = require("../models/Complaint");

// Turns Mongoose errors into friendly responses
const handleError = (error, res) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }
  if (error.name === "CastError") {
    return res.status(404).json({ message: "Complaint not found" });
  }
  res.status(500).json({ message: error.message });
};

// POST /api/complaints  (student files a complaint)
exports.createComplaint = async (req, res) => {
  try {
    const { title, category, description } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({ message: "Title, category and description are required" });
    }

    const complaint = await Complaint.create({
      student: req.user._id,   // taken from the token, not from the form
      title,
      category,
      description,
    });

    res.status(201).json(complaint);
  } catch (error) {
    handleError(error, res);
  }
};

// GET /api/complaints/my  (student sees only their own)
exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ student: req.user._id }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    handleError(error, res);
  }
};

// GET /api/complaints  (admin sees all, optional filters)
exports.getAllComplaints = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;

    const complaints = await Complaint.find(filter)
      .populate("student", "name email roomNumber")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    handleError(error, res);
  }
};

// GET /api/complaints/stats  (admin dashboard numbers)
exports.getStats = async (req, res) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);

    res.json({ total, pending, inProgress, resolved });
  } catch (error) {
    handleError(error, res);
  }
};

// PUT /api/complaints/:id  (admin updates status and remark)
exports.updateComplaint = async (req, res) => {
  try {
    const { status, adminRemark } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (status) complaint.status = status;
    if (adminRemark !== undefined) complaint.adminRemark = adminRemark;

    const updated = await complaint.save();
    res.json(updated);
  } catch (error) {
    handleError(error, res);
  }
};

// DELETE /api/complaints/:id  (student deletes own pending complaint)
exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    const isOwner = complaint.student.toString() === req.user._id.toString();
    if (!isOwner) {
      return res.status(403).json({ message: "You can delete only your own complaints" });
    }
    if (complaint.status !== "Pending") {
      return res.status(400).json({ message: "Only pending complaints can be deleted" });
    }

    await complaint.deleteOne();
    res.json({ message: "Complaint deleted" });
  } catch (error) {
    handleError(error, res);
  }
};