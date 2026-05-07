import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function AdminLogin() {
  const [adminId, setAdminId] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const nav = useNavigate();

  function handleAdminLogin() {
    if (adminId === "admin" && adminPass === "admin123") {
      alert("✅ Admin Login Successful!");
      nav("/admin"); // redirect to admin page
    } else {
      alert("❌ Invalid Admin Credentials!");
    }
  }

  // --- Styles ---
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins, sans-serif",
    position: "relative",
  };

  const boxStyle = {
    backgroundColor: "#1a1a1a",
    padding: "40px 50px",
    borderRadius: "20px",
    boxShadow: "0 0 25px rgba(255, 255, 255, 0.05)",
    width: "350px",
    textAlign: "center",
    transition: "all 0.3s ease",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    border: "none",
    outline: "none",
    background: "#2a2a2a",
    color: "#fff",
    borderRadius: "8px",
    transition: "box-shadow 0.3s ease",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #7b68ee, #6a5acd)",
    color: "white",
    border: "none",
    padding: "12px",
    marginTop: "15px",
    borderRadius: "10px",
    width: "100%",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "600",
    transition: "all 0.3s ease",
  };

  const backButton = {
    position: "absolute",
    top: "25px",
    left: "25px",
    background: "transparent",
    color: "#00c896",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
  };

  return (
    <div style={pageStyle}>
      <button onClick={() => nav("/login")} style={backButton}>
        ⬅️ Back to Login
      </button>

      <div
        style={boxStyle}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow =
            "0 0 40px rgba(255,255,255,0.1)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow =
            "0 0 25px rgba(255,255,255,0.05)")
        }
      >
        <h1 style={{ marginBottom: "25px", color: "#ccc" }}>Admin Login</h1>

        <input
          type="text"
          placeholder="Admin ID"
          value={adminId}
          onChange={(e) => setAdminId(e.target.value)}
          style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px #7b68ee")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />

        <input
          type="password"
          placeholder="Password"
          value={adminPass}
          onChange={(e) => setAdminPass(e.target.value)}
          style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px #7b68ee")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />

        <button
          style={buttonStyle}
          onClick={handleAdminLogin}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #8a7ff5, #7b68ee)";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #7b68ee, #6a5acd)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          🔐 Login as Admin
        </button>

        <p style={{ marginTop: "15px", fontSize: "13px", color: "#aaa" }}>
          Admin Access Only
        </p>
      </div>
    </div>
  );
}
