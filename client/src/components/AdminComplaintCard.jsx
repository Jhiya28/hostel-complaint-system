import { useState } from "react";
import API from "../api/axios";
import StatusBadge from "./StatusBadge";
import { STATUSES } from "../constants";

const AdminComplaintCard = ({ complaint, onUpdated }) => {
  const [status, setStatus] = useState(complaint.status);
  const [remark, setRemark] = useState(complaint.adminRemark || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // true only when the admin has changed something that isn't saved yet
  const changed =
    status !== complaint.status || remark !== (complaint.adminRemark || "");

  const date = new Date(complaint.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const { data } = await API.put(`/complaints/${complaint._id}`, {
        status,
        adminRemark: remark,
      });
      onUpdated(data);
      setMessage("Saved");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update complaint");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="complaint">
      <div className="complaint-header">
        <span className="complaint-title">{complaint.title}</span>
        <StatusBadge status={complaint.status} />
      </div>

      <div className="student-info">
        {complaint.student?.name || "Unknown student"}
        {complaint.student?.roomNumber && ` • Room ${complaint.student.roomNumber}`}
        {complaint.student?.email && ` • ${complaint.student.email}`}
      </div>

      <div className="complaint-meta">
        {complaint.category} • {date}
      </div>

      <p>{complaint.description}</p>

      <div className="admin-controls">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          placeholder="Add a remark for the student (optional)"
          maxLength={300}
        />

        <button onClick={handleSave} disabled={!changed || saving}>
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
      {message && !changed && <div className="saved-msg">✓ {message}</div>}
    </div>
  );
};

export default AdminComplaintCard;