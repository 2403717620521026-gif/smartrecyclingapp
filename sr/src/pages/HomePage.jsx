import React from "react";

const HomePage = ({ submissions, users, redeemed, onGoSubmit, onGoLeaderboard }) => {
  const stats = [
    { value: submissions.length, label: "Recycling Submissions" },
    {
      value: users.reduce((sum, u) => sum + u.totalPoints, 0),
      label: "Total Eco Points"
    },
    { value: users.length, label: "Registered Users" },
    { value: redeemed.length, label: "Rewards Redeemed" }
  ];

  const features = [
    {
      icon: "📤",
      title: "Recycling Submission",
      text: "Upload proof with waste type, quantity, location and image."
    },
    {
      icon: "🏅",
      title: "Reward Points System",
      text: "Different waste types give different eco points."
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      text: "Track total recycled waste and your contribution."
    },
    {
      icon: "🧑‍💼",
      title: "Admin Verification",
      text: "Admin verifies each submission before awarding points."
    },
    {
      icon: "🌍",
      title: "Sustainability Focus",
      text: "Designed for colleges, apartments, NGOs and municipalities."
    },
    {
      icon: "🎮",
      title: "Gamified Leaderboard",
      text: "Compete with friends and become a top recycler."
    }
  ];

  const steps = [
    "Register / Login as user.",
    "Upload recycling proof with image & details.",
    "Admin verifies submission.",
    "Points credited and leaderboard updated.",
    "Redeem eco points for rewards."
  ];

  return (
    <>
      <section className="page-section hero">
        <div>
          <div className="hero-badge">🌱 Smart Recycling Reward System</div>
          <h1 className="hero-title">Turn Recycling Into Rewards</h1>
          <p className="hero-subtitle">
            Users upload recycling activities, earn eco reward points, see
            their history and redeem rewards through a gamified dashboard.
            Admins verify submissions and track total waste recycled.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onGoSubmit}>
              Start Recycling
            </button>
            <button className="btn-secondary" onClick={onGoLeaderboard}>
              View Leaderboard
            </button>
          </div>
          <div className="hero-tags">
            <span className="hero-tag-pill">QR / Image Verification</span>
            <span className="hero-tag-pill">Reward Points</span>
            <span className="hero-tag-pill">Admin Approval</span>
            <span className="hero-tag-pill">History & Analytics</span>
          </div>
        </div>

        <aside className="hero-card">
          <div className="hero-card-header">
            <div className="hero-card-title">Eco Impact Snapshot</div>
            <div className="hero-card-sub">Sample analytics from the system</div>
          </div>
          <div className="hero-metric-row">
            <span>Submissions</span>
            <strong>{submissions.length}</strong>
          </div>
          <div className="hero-metric-row">
            <span>Total Eco Points</span>
            <strong>
              {users.reduce((sum, u) => sum + u.totalPoints, 0)}
            </strong>
          </div>
          <div className="hero-metric-row">
            <span>Active Users</span>
            <strong>{users.length}</strong>
          </div>
          <div className="hero-metric-row">
            <span>Rewards Redeemed</span>
            <strong>{redeemed.length}</strong>
          </div>
        </aside>
      </section>

      <section className="page-section">
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section" id="features">
        <div className="section-header">
          <div className="section-kicker">Platform Features</div>
          <h2 className="section-title">
            Real‑world sustainability workflow with rewards
          </h2>
          <p className="section-subtitle">
            Everything from your project idea: submission, verification, points,
            leaderboard, history, redeem.
          </p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <article key={f.title} className="feature-card">
              <div className="feature-icon-circle">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <p className="feature-text">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" id="workflow">
        <div className="section-header">
          <div className="section-kicker">Flow</div>
          <h2 className="section-title">Overall System Flow</h2>
        </div>
        <div className="workflow-grid">
          {steps.map((step, idx) => (
            <div key={idx} className="workflow-card">
              <div className="workflow-step-number">0{idx + 1}</div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;