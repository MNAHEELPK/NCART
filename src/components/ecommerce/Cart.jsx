import { useContext, useState, useEffect } from "react";
import { myContext } from "../context";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, setCart } = useContext(myContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchProducts, setSearchProducts] = useState(cart);
  const nav = useNavigate();

  // ✅ Keep searchProducts in sync when cart updates
  useEffect(() => {
    setSearchProducts(cart);
  }, [cart]);

  // 🗑 Remove product
  function handleRemove(product) {
    setCart(cart.filter((data) => data.id !== product.id));
  }

  function confirmRemove(product) {
    if (
      window.confirm(
        `Are you sure you want to remove "${product.brand} ${product.name}" from the cart?`
      )
    ) {
      handleRemove(product);
    }
  }

  // ➕ Increment quantity
  function incrementbtn(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
      )
    );
  }

  // ➖ Decrement quantity
  function decrementbtn(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
          : item
      )
    );
  }

  // 💰 Total amount
  const totalamount = cart.reduce(
    (total, data) => total + data.price * data.qty,
    0
  );

  // 🔎 Search items
  function searchitem(e) {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === "") {
      setSearchProducts(cart);
      return;
    }

    const filtered = cart.filter((product) =>
      [product.name, product.brand, product.description]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase())
    );
    setSearchProducts(filtered);
  }

  // 💳 Proceed to payment
  function handleProceed() {
    nav("/payment", {
      state: { totalamount },
    });
  }

  // --- 💅 Styles ---
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
    padding: "40px 20px",
  };

  const inputStyle = {
    padding: "10px 15px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid #444",
    backgroundColor: "#1a1a1a",
    color: "#fff",
    marginBottom: "30px",
  };

  const gridStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  };

  const cardStyle = {
    width: "250px",
    backgroundColor: "#1a1a1a",
    borderRadius: "15px",
    boxShadow: "0 0 10px rgba(255,255,255,0.05)",
    padding: "20px",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #ff6b6b, #ff4757)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "8px 12px",
    margin: "5px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.3s ease",
  };

  const proceedButton = {
    ...buttonStyle,
    marginTop: "25px",
    padding: "12px 20px",
    fontSize: "16px",
    background: "linear-gradient(135deg, #00c896, #00a86b)",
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

      <h1 style={{ marginBottom: "20px", color: "#ccc" }}>🛒 Your Cart</h1>

      <input
        type="text"
        onChange={searchitem}
        value={searchQuery}
        placeholder="🔎 Search in cart..."
        style={inputStyle}
      />

      {cart.length > 0 ? (
        <>
          <div style={gridStyle}>
            {(searchQuery ? searchProducts : cart).map((product) => (
              <div
                key={product.id}
                style={cardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 0 20px rgba(255,255,255,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 0 10px rgba(255,255,255,0.05)";
                }}
              >
                <h3 style={{ marginBottom: "5px" }}>{product.brand}</h3>
                <h4 style={{ marginBottom: "10px", color: "#ccc" }}>
                  {product.name}
                </h4>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    objectFit: "cover",
                  }}
                />
                <div>
                  <button
                    onClick={() => decrementbtn(product.id)}
                    style={buttonStyle}
                  >
                    ➖
                  </button>
                  <span style={{ margin: "0 10px", fontWeight: "600" }}>
                    {product.qty}
                  </span>
                  <button
                    onClick={() => incrementbtn(product.id)}
                    style={buttonStyle}
                  >
                    ➕
                  </button>
                </div>
                <p style={{ color: "#bdbdbd", marginTop: "10px" }}>
                  Price: ₹{product.price * product.qty}
                </p>
                <button
                  onClick={() => confirmRemove(product)}
                  style={buttonStyle}
                >
                  Remove ❌
                </button>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "40px", color: "#aaa" }}>
            Total Cart Value:{" "}
            <span style={{ color: "#00c896" }}>₹{totalamount}</span>
          </h3>

          <button onClick={handleProceed} style={proceedButton}>
            Proceed to Payment 💳
          </button>
        </>
      ) : (
        <p style={{ color: "#888", marginTop: "40px", fontSize: "18px" }}>
          Your cart is empty!
        </p>
      )}
    </div>
  );
}
