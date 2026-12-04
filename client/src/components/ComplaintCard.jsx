import StatusBadge from "./StatusBadge";

const ComplaintCard = ({ complaint, onDelete }) => {
  const date = new Date(complaint.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="complaint">
      <div className="complaint-header">
        <span className="complaint-title">{complaint.title}</span>
        <StatusBadge status={complaint.status} />
      </div>

      <div className="complaint-meta">
        {complaint.category} • {date}
      </div>

      <p>{complaint.description}</p>

      {complaint.adminRemark && (
        <div className="admin-remark">
          <strong>Admin remark:</strong> {complaint.adminRemark}
        </div>
      )}

      {complaint.status === "Pending" && (
        <button className="btn-danger" onClick={() => onDelete(complaint._id)}>
          Delete
        </button>
      )}
    </div>
  );
};

export default ComplaintCard;
