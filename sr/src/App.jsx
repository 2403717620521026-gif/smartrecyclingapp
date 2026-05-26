import React, { useState, useMemo, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import HomePage from "./pages/HomePage.jsx";
import SubmitPage from "./pages/SubmitPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import LeaderboardPage from "./pages/LeaderboardPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import RedeemPage from "./pages/RedeemPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const initialUsers = [];

const initialRewards = [
  { id: 1, title: "Coffee Coupon", cost: 50, description: "₹50 off at campus cafe" },
  { id: 2, title: "Stationery Voucher", cost: 80, description: "Eco notebooks & pens" },
  { id: 3, title: "Tree Plantation Badge", cost: 100, description: "Special eco badge" }
];

const wastePointsMap = {
  plastic: 10,
  paper: 5,
  ewaste: 20,
  metal: 15
};

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [submissions, setSubmissions] = useState([]);
  const [rewards] = useState(initialRewards);
  const [redeemed, setRedeemed] = useState([]);

  const [submitForm, setSubmitForm] = useState({
    wasteType: "",
    quantity: "",
    location: "",
    imageFile: null
  });
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [submitError, setSubmitError] = useState("");

  const [adminFilter, setAdminFilter] = useState("pending");

  const [loginForm, setLoginForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Initial load: users + submissions from backend
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Users
        const resUsers = await fetch(`${BASE_URL}/api/users`);
        const usersData = await resUsers.json();
        const mappedUsers = usersData.map((u) => ({
          id: u._id,
          name: u.name,
          email: u.email,
          totalPoints: u.totalPoints
        }));
        setUsers(mappedUsers);

        // Submissions
        const resSubs = await fetch(`${BASE_URL}/api/submissions`);
        const subsData = await resSubs.json();
        const mappedSubs = subsData.map((s) => ({
          id: s._id,
          userId: s.user?._id || s.user,
          userName: s.user?.name || "",
          wasteType: s.wasteType,
          quantity: s.quantity,
          location: s.location,
          imageUrl: s.imageUrl,
          status: s.status,
          points: s.points,
          createdAt: s.createdAt
        }));
        setSubmissions(mappedSubs);
      } catch (err) {
        console.error("Error fetching initial data:", err);
      }
    };

    fetchInitialData();
  }, []);

  const leaderboard = useMemo(() => {
    const sorted = [...users].sort((a, b) => b.totalPoints - a.totalPoints);
    return sorted;
  }, [users]);

  const currentUserSubmissions = useMemo(
    () => (currentUser ? submissions.filter((s) => s.userId === currentUser.id) : []),
    [submissions, currentUser]
  );

  const handleNavChange = (page) => {
    if (!isLoggedIn && page !== "home" && page !== "login") {
      setCurrentPage("login");
    } else {
      setCurrentPage(page);
    }
  };

  const handleSubmitChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "imageFile") {
      const file = files && files[0];
      if (file) {
        setSubmitForm((prev) => ({ ...prev, imageFile: file }));
        const localUrl = URL.createObjectURL(file);
        setImagePreviewUrl(localUrl);
      }
    } else {
      setSubmitForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCreateSubmission = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!currentUser) {
      setSubmitError("Please login first.");
      return;
    }

    if (
      !submitForm.wasteType ||
      !submitForm.quantity ||
      !submitForm.location ||
      !submitForm.imageFile
    ) {
      setSubmitError("Please fill all fields and upload an image.");
      return;
    }

    const quantityNumber = Number(submitForm.quantity);
    if (Number.isNaN(quantityNumber) || quantityNumber <= 0) {
      setSubmitError("Quantity must be a positive number.");
      return;
    }

    const basePoints = wastePointsMap[submitForm.wasteType] || 0;
    const points = basePoints * quantityNumber;

    const imageUrl = imagePreviewUrl || "local-preview://image";

    try {
      const res = await fetch(`${BASE_URL}/api/submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: currentUser.id,
          wasteType: submitForm.wasteType,
          quantity: quantityNumber,
          location: submitForm.location,
          imageUrl
        })
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Create submission error:", data);
        setSubmitError(data.message || "Something went wrong.");
        return;
      }

      const newSubmission = {
        id: data._id,
        userId: currentUser.id,
        userName: currentUser.name,
        wasteType: data.wasteType,
        quantity: data.quantity,
        location: data.location,
        imageUrl: data.imageUrl,
        status: data.status,
        points: data.points,
        createdAt: data.createdAt
      };

      setSubmissions((prev) => [newSubmission, ...prev]);
      setSubmitForm({
        wasteType: "",
        quantity: "",
        location: "",
        imageFile: null
      });
      setImagePreviewUrl("");
    } catch (err) {
      console.error("Error creating submission:", err);
      setSubmitError("Server error.");
    }
  };

  const handleApprove = async (submissionId) => {
    try {
      const res = await fetch(
        `${BASE_URL}/api/submissions/${submissionId}/approve`,
        { method: "PATCH" }
      );
      const data = await res.json();
      if (!res.ok) {
        console.error("Approve error:", data);
        return;
      }

      const updatedSubmission = data.submission;
      const updatedUser = data.user;

      setSubmissions((prev) =>
        prev.map((s) =>
          s.id === updatedSubmission._id
            ? {
                ...s,
                status: updatedSubmission.status,
                points: updatedSubmission.points
              }
            : s
        )
      );

      setUsers((prev) =>
        prev.map((u) =>
          u.id === updatedUser._id
            ? { ...u, totalPoints: updatedUser.totalPoints }
            : u
        )
      );

      if (currentUser && currentUser.id === updatedUser._id) {
        setCurrentUser((prev) => ({
          ...prev,
          totalPoints: updatedUser.totalPoints
        }));
      }
    } catch (err) {
      console.error("Approve request failed:", err);
    }
  };

  const handleReject = async (submissionId) => {
    try {
      const res = await fetch(
        `${BASE_URL}/api/submissions/${submissionId}/reject`,
        { method: "PATCH" }
      );
      const data = await res.json();
      if (!res.ok) {
        console.error("Reject error:", data);
        return;
      }

      setSubmissions((prev) =>
        prev.map((s) =>
          s.id === data._id ? { ...s, status: data.status } : s
        )
      );
    } catch (err) {
      console.error("Reject request failed:", err);
    }
  };

  const handleRedeem = (reward) => {
    if (!currentUser) return;
    if (currentUser.totalPoints < reward.cost) return;

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, totalPoints: u.totalPoints - reward.cost }
          : u
      )
    );
    setCurrentUser((prev) => ({
      ...prev,
      totalPoints: prev.totalPoints - reward.cost
    }));
    setRedeemed((prev) => [
      ...prev,
      { ...reward, redeemedAt: new Date().toLocaleString() }
    ]);
  };

  const handleSwitchUser = (userId) => {
    const u = users.find((usr) => usr.id === userId);
    if (u) {
      setCurrentUser(u);
      setIsLoggedIn(true);
    }
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    // existing user loginக்கும் new user registrationக்கும்
    if (!loginForm.email || !loginForm.password) return;

    try {
      const res = await fetch(`${BASE_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: loginForm.name,
          email: loginForm.email,
          password: loginForm.password
        })
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Login error:", data);
        return;
      }

      const loggedUser = {
        id: data._id,
        name: data.name,
        email: data.email,
        totalPoints: data.totalPoints
      };

      setUsers((prev) => {
        const exists = prev.find((u) => u.id === loggedUser.id);
        if (exists) {
          return prev.map((u) =>
            u.id === loggedUser.id ? loggedUser : u
          );
        }
        return [...prev, loggedUser];
      });

      setCurrentUser(loggedUser);
      setIsLoggedIn(true);
      setCurrentPage("home");
    } catch (err) {
      console.error("Login submit error:", err);
    }
  };

  const handleQuickSelectUser = (id) => {
    const u = users.find((usr) => usr.id === id);
    if (u) {
      setCurrentUser(u);
      setIsLoggedIn(true);
      setCurrentPage("home");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage("home");
  };

  // RENDER ROUTE
  let pageContent = null;

  if (currentPage === "home") {
    pageContent = (
      <HomePage
        submissions={submissions}
        users={users}
        redeemed={redeemed}
        onGoSubmit={() => handleNavChange("submit")}
        onGoLeaderboard={() => handleNavChange("leaderboard")}
      />
    );
  } else if (currentPage === "submit") {
    pageContent = (
      <SubmitPage
        submitForm={submitForm}
        submitError={submitError}
        onChange={handleSubmitChange}
        onSubmit={handleCreateSubmission}
        imagePreviewUrl={imagePreviewUrl}
      />
    );
  } else if (currentPage === "history") {
    pageContent = <HistoryPage submissions={currentUserSubmissions} />;
  } else if (currentPage === "leaderboard") {
    pageContent = <LeaderboardPage leaderboard={leaderboard} />;
  } else if (currentPage === "admin") {
    pageContent = (
      <AdminPage
        adminFilter={adminFilter}
        onFilterChange={setAdminFilter}
        submissions={submissions}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    );
  } else if (currentPage === "redeem") {
    pageContent = (
      <RedeemPage
        currentUser={currentUser}
        rewards={rewards}
        redeemed={redeemed}
        onRedeem={handleRedeem}
      />
    );
  } else if (currentPage === "login") {
    pageContent = (
      <LoginPage
        loginForm={loginForm}
        onChange={handleLoginChange}
        onSubmit={handleLoginSubmit}
        users={users}
        onQuickSelectUser={handleQuickSelectUser}
      />
    );
  }

  return (
    <div className="app-root">
      <Navbar
        currentPage={currentPage}
        onNavChange={handleNavChange}
        users={users}
        currentUser={currentUser}
        onSwitchUser={handleSwitchUser}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onGoLogin={() => setCurrentPage("login")}
        onGoRegister={() => setCurrentPage("login")}
      />

      <main>{pageContent}</main>

      <Footer />
    </div>
  );
};

export default App;