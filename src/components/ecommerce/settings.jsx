import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { myContext } from "../context";

export default function Settings() {
  const nav = useNavigate();
  const { user, setUser, currentUser, setCurrentUser, setCart, setLike } =
    useContext(myContext);

  // 🚪 Logout — clears cart, wishlist, and current user only
  function logoutbtn() {
    if (window.confirm("Are you sure you want to logout?")) {
      // ✅ Clear session-related states only
      setCurrentUser(null);
      setCart([]);
      setLike([]);

      // ✅ Remove session data from localStorage only
      localStorage.removeItem("currentUser");
      localStorage.removeItem("cart");
      localStorage.removeItem("like");

      alert("✅ You have been logged out successfully!");
      nav("/login");
    }
  }

  // ❌ Delete Account — safely removes current user only
  function Accountdlt() {
    if (!currentUser) {
      alert("⚠️ No user logged in.");
      return;
    }

    if (window.confirm("Are you sure you want to delete your account?")) {
      // ✅ Read saved users from localStorage directly
      const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = savedUsers.filter(
        (u) => u.email !== currentUser.email
      );

      // ✅ Update only if there’s a difference
      if (updatedUsers.length !== savedUsers.length) {
        localStorage.setItem("users", JSON.stringify(updatedUsers));
        setUser(updatedUsers);
      }

      // ✅ Clear only session data
      setCurrentUser(null);
      setCart([]);
      setLike([]);

      localStorage.removeItem("currentUser");
      localStorage.removeItem("cart");
      localStorage.removeItem("like");

      alert("🗑️ Your account has been deleted successfully.");
      nav("/");
    }
  }

  // 🔐 Admin Login
  function handleAdminLogin() {
    nav("/adminlogin");
  }

  // 🎨 Styles
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
    padding: "60px 20px",
  };

  const cardStyle = {
    backgroundColor: "#1a1a1a",
    borderRadius: "15px",
    boxShadow: "0 0 20px rgba(255,255,255,0.05)",
    width: "350px",
    margin: "100px auto",
    padding: "40px 30px",
  };

  const buttonStyle = {
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "12px 18px",
    margin: "10px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.3s ease",
    width: "80%",
  };

  const logoutButton = {
    ...buttonStyle,
    background: "linear-gradient(135deg, #00c896, #00a86b)",
  };

  const deleteButton = {
    ...buttonStyle,
    background: "linear-gradient(135deg, #ff6b6b, #ff3b3b)",
  };

  const adminButton = {
    ...buttonStyle,
    background: "linear-gradient(135deg, #7b68ee, #6a5acd)",
  };

  return (
    <div style={pageStyle}>
      <Link
        to="/home"
        style={{
          display: "inline-block",
          color: "#00c896",
          textDecoration: "none",
          marginBottom: "25px",
          fontWeight: "500",
        }}
      >
        ⬅️ Back to Home
      </Link>

      <h1 style={{ marginBottom: "20px", color: "#ccc" }}>⚙️ Settings</h1>

      <div style={cardStyle}>
        <h2 style={{ marginBottom: "25px", color: "#ddd" }}>
          Manage Your Account
        </h2>

        {/* 🚪 Logout */}
        <button
          onClick={logoutbtn}
          style={logoutButton}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Logout
        </button>

        {/* ❌ Delete Account */}
        <button
          onClick={Accountdlt}
          style={deleteButton}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          ❌ Delete Account
        </button>

        {/* 🔐 Admin Login */}
        <button
          onClick={handleAdminLogin}
          style={adminButton}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Admin Login
        </button>
      </div>
    </div>
  );
}
