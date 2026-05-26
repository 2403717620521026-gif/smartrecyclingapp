import React from "react";

const AdminPage = ({
  adminFilter,
  onFilterChange,
  submissions,
  onApprove,
  onReject
}) => {
  const filtered =
    adminFilter === "pending"
      ? submissions.filter((s) => s.status === "Pending")
      : submissions;

  return (
    <section className="page-section">
      <div className="section-header">
        <div className="section-kicker">Admin Panel</div>
        <h2 className="section-title">Verify submissions & manage points</h2>
      </div>

      <div className="card">
        <div className="tab-buttons-row">
          <button
            className={`tab-btn ${adminFilter === "pending" ? "active" : ""}`}
            onClick={() => onFilterChange("pending")}
          >
            Pending Only
          </button>
          <button
            className={`tab-btn ${adminFilter === "all" ? "active" : ""}`}
            onClick={() => onFilterChange("all")}
          >
            All Submissions
          </button>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Type</th>
                <th>Qty</th>
                <th>Points</th>
                <th>Location</th>
                <th>Status</th>
                <th>Proof</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>No submissions found.</td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.id}>
                    <td>{s.userName}</td>
                    <td>{s.wasteType}</td>
                    <td>{s.quantity}</td>
                    <td>{s.points}</td>
                    <td>{s.location}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          s.status === "Pending"
                            ? "status-pending"
                            : s.status === "Approved"
                            ? "status-approved"
                            : "status-rejected"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td>
                      {s.imageUrl ? (
                        <a
                          href={s.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: "0.75rem" }}
                        >
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      {s.status === "Pending" ? (
                        <>
                          <button
                            className="btn-approve"
                            onClick={() => onApprove(s.id)}
                          >
                            Approve
                          </button>
                          <button
                            className="btn-reject"
                            onClick={() => onReject(s.id)}
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span style={{ fontSize: "0.75rem" }}>Completed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminPage;