import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { myContext } from "../context";

export default function Login() {
  const { user, setCurrentUser } = useContext(myContext); // ✅ added setCurrentUser
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  function handleLogin() {
    const loggedUser = user.find(
      (item) => item.email === email && item.password === password
    );

    if (loggedUser) {
      alert("✅ Login Successful!");
      setCurrentUser(loggedUser); // ✅ store user in context
      localStorage.setItem("currentUser", JSON.stringify(loggedUser)); // ✅ persist login
      nav("/home");
    } else {
      alert("❌ Wrong credentials!");
    }
  }

  function handleAdminLogin() {
    nav("/adminlogin");
  }

  // --- Inline Styles ---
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

  const containerStyle = {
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
    transition: "background 0.3s, box-shadow 0.3s",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #6a5acd, #483d8b)",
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

  const linkStyle = {
    color: "#7b68ee",
    textDecoration: "none",
    transition: "color 0.3s ease",
  };

  const adminButton = {
    position: "absolute",
    top: "25px",
    right: "25px",
    background: "linear-gradient(135deg, #7b68ee, #6a5acd)",
    border: "none",
    color: "#fff",
    borderRadius: "8px",
    padding: "10px 16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
    boxShadow: "0 0 10px rgba(123,104,238,0.5)",
  };

  return (
    <div style={pageStyle}>
      {/* Admin Login Button */}
      <button
        onClick={handleAdminLogin}
        style={adminButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 0 15px rgba(123,104,238,0.8)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 0 10px rgba(123,104,238,0.5)";
        }}
      >
        Admin Login
      </button>

      {/* Login Box */}
      <div
        style={containerStyle}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow =
            "0 0 40px rgba(255,255,255,0.1)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow =
            "0 0 25px rgba(255,255,255,0.05)")
        }
      >
        <h1 style={{ marginBottom: "25px" }}>Login</h1>

        <input
          type="text"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Email"
          style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px #6a5acd")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />

        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="Password"
          style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px #6a5acd")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />

        <button
          onClick={handleLogin}
          style={buttonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #7b68ee, #6a5acd)";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #6a5acd, #483d8b)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Login
        </button>

        <p style={{ marginTop: "15px", fontSize: "13px" }}>
          Don’t have an account?{" "}
          <Link to="/" style={linkStyle}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
