import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import ComplaintForm from "../components/ComplaintForm";
import ComplaintCard from "../components/ComplaintCard";

const StudentDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs once when the page opens: load my complaints
  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const { data } = await API.get("/complaints/my");
        setComplaints(data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load complaints");
      } finally {
        setLoading(false);
      }
    };
    loadComplaints();
  }, []);

  const handleCreated = (newComplaint) => {
    setComplaints([newComplaint, ...complaints]); // newest on top
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await API.delete(`/complaints/${id}`);
      setComplaints(complaints.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete complaint");
    }
  };

  const count = (status) => complaints.filter((c) => c.status === status).length;

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="summary">
          <div className="summary-card">
            <div className="count">{complaints.length}</div>
            <div className="label">Total</div>
          </div>
          <div className="summary-card">
            <div className="count">{count("Pending")}</div>
            <div className="label">Pending</div>
          </div>
          <div className="summary-card">
            <div className="count">{count("In Progress")}</div>
            <div className="label">In Progress</div>
          </div>
          <div className="summary-card">
            <div className="count">{count("Resolved")}</div>
            <div className="label">Resolved</div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="card">
            <h3>File a New Complaint</h3>
            <ComplaintForm onCreated={handleCreated} />
          </div>

          <div className="card">
            <h3>My Complaints</h3>
            {loading && <p className="empty">Loading...</p>}
            {error && <div className="error">{error}</div>}
            {!loading && !error && complaints.length === 0 && (
              <p className="empty">You haven't filed any complaints yet.</p>
            )}
            {complaints.map((c) => (
              <ComplaintCard key={c._id} complaint={c} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;