import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import AdminComplaintCard from "../components/AdminComplaintCard";
import { CATEGORIES, STATUSES } from "../constants";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [statsKey, setStatsKey] = useState(0); // change it to reload the counts
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ status: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the dashboard counts (on open, and again whenever statsKey changes)
  useEffect(() => {
    const loadStats = async () => {
      try {
        const { data } = await API.get("/complaints/stats");
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadStats();
  }, [statsKey]);

  // Load the complaints (on open, and again whenever a filter changes)
  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const params = {};
        if (filters.status) params.status = filters.status;
        if (filters.category) params.category = filters.category;

        const { data } = await API.get("/complaints", { params });
        setComplaints(data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Could not load complaints");
      } finally {
        setLoading(false);
      }
    };
    loadComplaints();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => setFilters({ status: "", category: "" });

  // After a save: merge the new status/remark into the existing item
  const handleUpdated = (updated) => {
    setComplaints(
      complaints.map((c) =>
        c._id === updated._id
          ? { ...c, status: updated.status, adminRemark: updated.adminRemark }
          : c
      )
    );
    setStatsKey(statsKey + 1); // refresh the counts
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="summary">
          <div className="summary-card">
            <div className="count">{stats.total}</div>
            <div className="label">Total</div>
          </div>
          <div className="summary-card">
            <div className="count">{stats.pending}</div>
            <div className="label">Pending</div>
          </div>
          <div className="summary-card">
            <div className="count">{stats.inProgress}</div>
            <div className="label">In Progress</div>
          </div>
          <div className="summary-card">
            <div className="count">{stats.resolved}</div>
            <div className="label">Resolved</div>
          </div>
        </div>

        <div className="card">
          <h3>All Complaints</h3>

          <div className="filters">
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select name="category" value={filters.category} onChange={handleFilterChange}>
              <option value="">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button className="btn-secondary" onClick={clearFilters}>
              Clear filters
            </button>

            <span className="result-count">
              Showing {complaints.length} complaint{complaints.length !== 1 && "s"}
            </span>
          </div>

          {loading && <p className="empty">Loading...</p>}
          {error && <div className="error">{error}</div>}
          {!loading && !error && complaints.length === 0 && (
            <p className="empty">No complaints found.</p>
          )}

          {complaints.map((c) => (
            <AdminComplaintCard key={c._id} complaint={c} onUpdated={handleUpdated} />
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;