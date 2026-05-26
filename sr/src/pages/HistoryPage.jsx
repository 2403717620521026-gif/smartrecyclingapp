import React from "react";

const HistoryPage = ({ submissions }) => {
  return (
    <section className="page-section">
      <div className="section-header">
        <div className="section-kicker">Recycling History</div>
        <h2 className="section-title">Your past submissions</h2>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Waste Type</th>
                <th>Qty (kg)</th>
                <th>Location</th>
                <th>Points</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={5}>No submissions yet.</td>
                </tr>
              ) : (
                submissions.map((s) => (
                  <tr key={s.id}>
                    <td>{s.wasteType}</td>
                    <td>{s.quantity}</td>
                    <td>{s.location}</td>
                    <td>{s.status === "Approved" ? s.points : "-"}</td>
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

export default HistoryPage;