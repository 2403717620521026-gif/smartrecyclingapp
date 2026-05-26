import React from "react";

const LeaderboardPage = ({ leaderboard }) => {
  return (
    <section className="page-section">
      <div className="section-header">
        <div className="section-kicker">Leaderboard & Gamification</div>
        <h2 className="section-title">Top eco contributors</h2>
      </div>

      <div className="card">
        <div className="leaderboard-panel">
          {leaderboard.map((u, index) => (
            <div
              key={u.id}
              className="leader-card"
              style={
                index === 0 ? { background: "#ecfdf5", fontWeight: 600 } : undefined
              }
            >
              <div className="leader-rank">{index + 1}</div>
              <div className="leader-info">
                <div>{u.name}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  {u.totalPoints} pts
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeaderboardPage;