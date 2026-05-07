import { useLocation, useNavigate, Link } from "react-router-dom";
import { useContext } from "react";
import { myContext } from "./context"; // ✅ correct if Payment.jsx is outside /ecommerce

export default function Payment() {
  const { state } = useLocation();
  const nav = useNavigate();

  const { cart, setCart, orders, setOrders, currentUser } = useContext(myContext);

  // ✅ Handle if user directly visits /payment
  const totalamount = state?.totalamount || cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  function handlePayment() {
    if (!cart || cart.length === 0) {
      alert("🛒 Your cart is empty!");
      nav("/home");
      return;
    }

    // 🧾 Create order entries for all cart items
    const newOrders = cart.map((item) => ({
      ...item,
      userEmail: currentUser?.email || "Guest User",
      orderDate: new Date().toLocaleString(),
      totalPrice: item.price * (item.qty || 1),
      qty: item.qty || 1,
    }));

    // ✅ Merge with existing orders safely
    const updatedOrders = [...(orders || []), ...newOrders];
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    // 🧹 Clear cart after successful payment
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));

    alert("✅ Payment Successful! Your order has been placed.");
    nav("/home");
  }

  // 🎨 Theme Styles
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
  };

  const cardStyle = {
    backgroundColor: "#1a1a1a",
    borderRadius: "20px",
    boxShadow: "0 0 25px rgba(255,255,255,0.05)",
    padding: "40px 30px",
    width: "350px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #00c896, #00a86b)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "14px 25px",
    marginTop: "25px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "16px",
    transition: "all 0.3s ease",
    width: "100%",
  };

  const cartListStyle = {
    backgroundColor: "#222",
    borderRadius: "10px",
    padding: "15px",
    marginTop: "15px",
    textAlign: "left",
    width: "100%",
  };

  return (
    <div style={pageStyle}>
      <Link
        to="/home"
        style={{
          position: "absolute",
          top: "20px",
          left: "25px",
          color: "#00c896",
          textDecoration: "none",
          fontWeight: "500",
        }}
      >
        ⬅️ Back to Home
      </Link>

      <div
        style={cardStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.03)";
          e.currentTarget.style.boxShadow = "0 0 35px rgba(255,255,255,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 0 25px rgba(255,255,255,0.05)";
        }}
      >
        <h1 style={{ color: "#ccc", marginBottom: "15px" }}>💳 Payment Page</h1>

        {totalamount > 0 ? (
          <>
            <p style={{ color: "#bbb", fontSize: "18px" }}>
              Total Amount to Pay:{" "}
              <span style={{ color: "#00c896", fontWeight: "600" }}>
                ₹{totalamount}
              </span>
            </p>

            {/* Order Summary */}
            <div style={cartListStyle}>
              <h4 style={{ color: "#00c896", marginBottom: "10px" }}>Order Summary:</h4>
              {cart.map((item, idx) => (
                <div key={idx} style={{ marginBottom: "8px", color: "#ddd", fontSize: "14px" }}>
                  • {item.name} ({item.brand}) × {item.qty} — ₹{item.price * item.qty}
                </div>
              ))}
            </div>

            <button
              style={buttonStyle}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
              onClick={handlePayment}
            >
              💰 Pay ₹{totalamount}
            </button>
          </>
        ) : (
          <p style={{ color: "#aaa", fontSize: "16px" }}>
            No payment information available.
          </p>
        )}
      </div>
    </div>
  );
}
