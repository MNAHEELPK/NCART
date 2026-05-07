import { useContext } from "react";
import { myContext } from "./context";
import { useParams, Link } from "react-router-dom";

export default function ViewProduct() {
  const { products, like, setLike, cart, setCart } = useContext(myContext);
  const { productId } = useParams();

  const product = products.find((pdt) => pdt.id == productId);

  if (!product) {
    return (
      <div
        style={{
          backgroundColor: "#0e0e0e",
          color: "#fff",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Poppins, sans-serif",
          flexDirection: "column",
        }}
      >
        <h2>⚠️ Product not found!</h2>
        <Link
          to="/"
          style={{
            color: "#00c896",
            textDecoration: "none",
            marginTop: "15px",
            fontWeight: "500",
          }}
        >
          ⬅️ Back to Home
        </Link>
      </div>
    );
  }

  // Handlers
  function handleLike(productData) {
    if (like.includes(productData)) {
      setLike(like.filter((p) => p !== productData));
    } else {
      setLike([...like, productData]);
    }
  }

  function handleAddToCart(productData) {
    const existing = cart.find((item) => item.id === productData.id);
    if (existing) {
      alert("This item is already in your cart!");
    } else {
      setCart([...cart, { ...productData, qty: 1 }]);
      alert("Item added to cart!");
    }
  }

  // 🎨 Styles
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    padding: "40px 20px",
  };

  const cardStyle = {
    backgroundColor: "#1a1a1a",
    borderRadius: "15px",
    boxShadow: "0 0 15px rgba(255,255,255,0.05)",
    padding: "30px",
    width: "350px",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const imgStyle = {
    width: "250px",
    height: "250px",
    borderRadius: "10px",
    objectFit: "cover",
    marginBottom: "15px",
  };

  const priceStyle = {
    fontWeight: "bold",
    color: "#00c896",
    fontSize: "20px",
  };

  const backLink = {
    color: "#00c896",
    textDecoration: "none",
    marginBottom: "25px",
    fontWeight: "500",
  };

  // Button states
  const isLiked = like.includes(product);
  const isInCart = cart.some((item) => item.id === product.id);

  return (
    <div style={pageStyle}>
      <Link to="/home" style={backLink}>
        ⬅️ Back to Home
      </Link>

      <div
        style={cardStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.03)";
          e.currentTarget.style.boxShadow = "0 0 25px rgba(255,255,255,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 0 15px rgba(255,255,255,0.05)";
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>{product.brand}</h2>
        <h3 style={{ marginBottom: "15px", color: "#ccc" }}>{product.name}</h3>
        <img src={product.image} alt={product.name} style={imgStyle} />
        <p style={{ color: "#bdbdbd", marginBottom: "10px" }}>
          {product.description}
        </p>
        <p style={priceStyle}>Price: ₹{product.price}</p>

        {/* ❤️ Like Button */}
        <button
          onClick={() => handleLike(product)}
          style={{
            background: isLiked
              ? "linear-gradient(135deg, #ff6b6b, #ff4757)"
              : "linear-gradient(135deg, #6a5acd, #483d8b)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 12px",
            marginRight: "10px",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
        >
          {isLiked ? "💔 Unlike" : "❤️ Like"}
        </button>

        {/* 🛒 Add to Cart / Item Added Button */}
        <button
          onClick={() => !isInCart && handleAddToCart(product)}
          disabled={isInCart}
          style={{
            background: isInCart
              ? "linear-gradient(135deg, #00c896, #00a87a)"
              : "linear-gradient(135deg, #7b68ee, #6a5acd)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 12px",
            cursor: isInCart ? "not-allowed" : "pointer",
            transition: "all 0.3s ease",
          }}
        >
          {isInCart ? "✅ Item Added" : "🛍️ Add to Cart"}
        </button>
      </div>
    </div>
  );
}
