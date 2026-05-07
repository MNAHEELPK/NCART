import { useContext } from "react";
import { myContext } from "../context";
import { Link } from "react-router-dom";


export default function Wishlist() {
  const { like, setLike } = useContext(myContext);

  function handleRemove(product) {
    setLike(like.filter((data) => data !== product));
  }

  function confirmRemove(product) {
    if (
      window.confirm(
        `Are you sure you want to remove "${product.brand} ${product.name}" from the wishlist?`
      )
    ) {
      handleRemove(product);
    }
  }

  // --- Styles ---
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    padding: "40px 20px",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "28px",
    marginBottom: "30px",
    color: "#bdbdbd",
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
    padding: "10px 15px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "500",
    transition: "all 0.3s ease",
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
      <h1 style={titleStyle}>💖 Your Wishlist</h1>

      {like.length === 0 ? (
        <p style={{ color: "#999", marginTop: "30px", fontSize: "18px" }}>
          Your wishlist is empty!
        </p>
      ) : (
        <div style={gridStyle}>
          {like.map((product) => (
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
              <p style={{ color: "#bdbdbd" }}>Price: ₹{product.price}</p>

              <button
                onClick={() => confirmRemove(product)}
                style={buttonStyle}
                onMouseEnter={(e) => {
                  e.target.style.background =
                    "linear-gradient(135deg, #ff8787, #ff6b6b)";
                  e.target.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background =
                    "linear-gradient(135deg, #ff6b6b, #ff4757)";
                  e.target.style.transform = "scale(1)";
                }}
              >
                Remove ❌
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
