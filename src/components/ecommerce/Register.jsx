import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { myContext } from "../context";

export default function Register() {
  const { user, setUser } = useContext(myContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState("");
  const navigate = useNavigate();

  // ✅ Check if email already exists
  function emailExists() {
    return user.some((item) => item.email === email);
  }

  // ✅ Password validation
  function validatePassword() {
    return password.length >= 6;
  }

  // ✅ Email format validation
  function validateEmail() {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  // ✅ Register handler
  function handleRegister() {
    if (!name || !email || !password) {
      return alert("Please fill all the fields!");
    }
    if (emailExists()) {
      return alert("Email is already registered!");
    }
    if (!validateEmail()) {
      return setEmailError("Please enter a valid Email Id!");
    }
    if (!validatePassword()) {
      return setPasswordError("Password should have minimum 6 characters");
    }

    const userData = { name, email, password };

    // ✅ Update state + localStorage
    const updatedUsers = [...user, userData];
    setUser(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Registration successful!");
    navigate("/login");
  }

  // 💅 Styles
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins, sans-serif",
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
    transition: "background 0.3s",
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

  return (
    <div style={pageStyle}>
      <div
        style={containerStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 0 40px rgba(255,255,255,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "0 0 25px rgba(255,255,255,0.05)";
        }}
      >
        <h1 style={{ marginBottom: "25px" }}>Register</h1>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          style={inputStyle}
        />

        <input
          type="text"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
          }}
          placeholder="Email"
          style={inputStyle}
        />
        {emailError && (
          <p style={{ color: "red", fontSize: "12px" }}>{emailError}</p>
        )}

        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setPasswordError("");
          }}
          placeholder="Password"
          style={inputStyle}
        />
        {passwordError && (
          <p style={{ color: "red", fontSize: "12px" }}>{passwordError}</p>
        )}

        <button
          onClick={handleRegister}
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
          Register
        </button>

        <p style={{ marginTop: "15px", fontSize: "13px" }}>
          Already have an account?{" "}
          <Link to="/login" style={linkStyle}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
