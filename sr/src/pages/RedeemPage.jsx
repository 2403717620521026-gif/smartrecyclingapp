import React from "react";

const RedeemPage = ({ currentUser, rewards, redeemed, onRedeem }) => {
  return (
    <section className="page-section">
      <div className="section-header">
        <div className="section-kicker">Reward Redemption</div>
        <h2 className="section-title">Redeem your eco points</h2>
        <p className="section-subtitle">
          Current user: <strong>{currentUser.name}</strong> —{" "}
          <strong>{currentUser.totalPoints}</strong> points available.
        </p>
      </div>

      <div className="card">
        <div className="redeem-grid">
          {rewards.map((r) => {
            const canRedeem = currentUser.totalPoints >= r.cost;
            return (
              <div key={r.id} className="redeem-card">
                <div style={{ fontWeight: 600 }}>{r.title}</div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  {r.description}
                </div>
                <div style={{ marginTop: "0.3rem", fontSize: "0.8rem" }}>
                  Cost: <strong>{r.cost} pts</strong>
                </div>
                <button
                  className="btn-small"
                  style={{
                    marginTop: "0.4rem",
                    background: canRedeem ? "var(--green-main)" : "#e5e7eb",
                    color: canRedeem ? "white" : "#6b7280",
                    cursor: canRedeem ? "pointer" : "not-allowed"
                  }}
                  onClick={() => canRedeem && onRedeem(r)}
                >
                  Redeem
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {redeemed.length > 0 && (
        <div className="card" style={{ marginTop: "1rem" }}>
          <div style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            Recently redeemed
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Reward</th>
                  <th>Redeemed At</th>
                </tr>
              </thead>
              <tbody>
                {redeemed.map((r, idx) => (
                  <tr key={idx}>
                    <td>{r.title}</td>
                    <td>{r.redeemedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default RedeemPage;