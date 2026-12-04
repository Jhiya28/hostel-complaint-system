const classMap = {
  Pending: "pending",
  "In Progress": "progress",
  Resolved: "resolved",
};

const StatusBadge = ({ status }) => {
  return <span className={`badge ${classMap[status]}`}>{status}</span>;
};

export default StatusBadge;