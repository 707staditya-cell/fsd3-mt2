import React from "react";

function StatusBadge({ status }) {
  const className = status === "Resolved"
    ? "status resolved"
    : status === "In Progress"
      ? "status progress"
      : "status pending";

  return <span className={className}>{status}</span>;
}

export default StatusBadge;
