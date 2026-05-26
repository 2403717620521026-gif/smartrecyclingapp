import React from "react";

const Navbar = ({
  currentPage,
  onNavChange,
  users,
  currentUser,
  onSwitchUser,
  isLoggedIn,
  onLogout,
  onGoLogin,
  onGoRegister
}) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="nav-logo">
          <div className="nav-logo-mark">♻️</div>
          <span>Smart Recycling</span>
        </div>

        <nav className="nav-links">
          <button
            className={`nav-link-btn ${currentPage === "home" ? "active" : ""}`}
            onClick={() => onNavChange("home")}
          >
            Home
          </button>
          <button
            className={`nav-link-btn ${currentPage === "submit" ? "active" : ""}`}
            onClick={() => onNavChange("submit")}
          >
            Submit
          </button>
          <button
            className={`nav-link-btn ${currentPage === "history" ? "active" : ""}`}
            onClick={() => onNavChange("history")}
          >
            History
          </button>
          <button
            className={`nav-link-btn ${
              currentPage === "leaderboard" ? "active" : ""
            }`}
            onClick={() => onNavChange("leaderboard")}
          >
            Leaderboard
          </button>
          <button
            className={`nav-link-btn ${currentPage === "admin" ? "active" : ""}`}
            onClick={() => onNavChange("admin")}
          >
            Admin
          </button>
          <button
            className={`nav-link-btn ${currentPage === "redeem" ? "active" : ""}`}
            onClick={() => onNavChange("redeem")}
          >
            Redeem
          </button>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {isLoggedIn && (
            <>
              <select
                value={currentUser?.id || ""}
                onChange={(e) => onSwitchUser(Number(e.target.value))}
                className="btn-ghost"
                style={{ fontSize: "0.75rem" }}
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
              <button className="nav-btn-primary">
                {currentUser?.name}: {currentUser?.totalPoints ?? 0} pts
              </button>
              <button className="nav-btn-outline" onClick={onLogout}>
                Logout
              </button>
            </>
          )}

          {!isLoggedIn && (
            <>
              <button className="nav-btn-outline" onClick={onGoLogin}>
                Login
              </button>
              <button className="nav-btn-primary" onClick={onGoRegister}>
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;