import React from "react";

const LoginPage = ({
  loginForm,
  onChange,
  onSubmit,
  users,
  onQuickSelectUser
}) => {
  return (
    <section className="page-section">
      <div className="section-header">
        <div className="section-kicker">Login</div>
        <h2 className="section-title">Access your eco dashboard</h2>
      </div>

      <div className="card" style={{ maxWidth: "480px", margin: "0 auto" }}>
        <form onSubmit={onSubmit}>
          <div className="form-field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={loginForm.name}
              onChange={onChange}
            />
          </div>
          <div className="form-field">
            <label>Email (mock)</label>
            <input
              type="email"
              name="email"
              value={loginForm.email}
              onChange={onChange}
            />
            <input
  type="password"
  name="password"
  value={loginForm.password}
  onChange={onChange}
  placeholder="Enter password"
  className="..."  // உன் existing className
/>
          </div>
          
          <div className="form-actions-row">
            <button type="submit" className="btn-small btn-secondary">
              Login
            </button>
          </div>
        </form>

        <p
          style={{
            marginTop: "0.9rem",
            fontSize: "0.8rem",
            color: "var(--text-muted)"
          }}
        >
          Or quick select existing demo user:
        </p>
        <div className="tab-buttons-row">
          {users.map((u) => (
            <button
              key={u.id}
              className="tab-btn"
              onClick={() => onQuickSelectUser(u.id)}
            >
              {u.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoginPage;