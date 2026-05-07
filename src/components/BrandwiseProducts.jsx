import { useContext, useEffect, useState } from "react";
import { myContext } from "./context";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function BrandwiseProducts() {
  const { products, like, setLike, cart, setCart, currentUser } = useContext(myContext);
  const { brandname } = useParams();
  const nav = useNavigate();
  const [authorized, setAuthorized] = useState(false);

  // ✅ Only show alert ONCE when not logged in
  useEffect(() => {
    if (!currentUser) {
      // Run only once after small delay (avoids React double-render)
      const timer = setTimeout(() => {
        alert("⚠️ Please login to view brand products!");
        nav("/login");
      }, 200);
      return () => clearTimeout(timer);
    } else {
      setAuthorized(true);
    }
  }, [currentUser, nav]);

  // 🛑 Stop rendering until login verified
  if (!authorized && !currentUser) return null;

  // ✅ Safe brand filtering (case insensitive)
  const brandedProducts = products.filter((product) =>
    product.brand.trim().toLowerCase() === brandname.trim().toLowerCase()
  );

  // ❤️ Like Product
  function handleLike(productData) {
    if (!currentUser) {
      alert("⚠️ Please login to use Wishlist!");
      nav("/login");
      return;
    }

    if (like.includes(productData)) {
      setLike(like.filter((p) => p !== productData));
    } else {
      setLike([...like, productData]);
    }
  }

  // 🛒 Add to Cart
  function handleAddToCart(productData) {
    if (!currentUser) {
      alert("⚠️ Please login to add items to your cart!");
      nav("/login");
      return;
    }

    const existing = cart.find((item) => item.id === productData.id);
    if (existing) {
      alert("This item is already in your cart!");
    } else {
      setCart([...cart, { ...productData, qty: 1 }]);
      alert("✅ Item added to cart!");
    }
  }

  // 👁️ View Product Details
  function handleImgClick(pId) {
    nav(`/product/${pId}`);
  }

  return (
    <div
      style={{
        backgroundColor: "#0e0e0e",
        color: "#fff",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
        padding: "40px 20px",
      }}
    >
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

      <h1 style={{ color: "#ccc", fontSize: "28px", marginBottom: "40px" }}>
        Products from{" "}
        <span style={{ color: "#7b68ee" }}>"{brandname.toUpperCase()}"</span>
      </h1>

      {brandedProducts.length > 0 ? (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {brandedProducts.map((product) => {
            const isLiked = like.includes(product);
            const isInCart = cart.some((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                style={{
                  width: "250px",
                  backgroundColor: "#1a1a1a",
                  borderRadius: "15px",
                  boxShadow: "0 0 10px rgba(255,255,255,0.05)",
                  padding: "20px",
                  textAlign: "center",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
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

                {/* 🖼️ Clickable Product Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    objectFit: "cover",
                    cursor: "pointer",
                    transition: "transform 0.3s ease",
                  }}
                  onClick={() => handleImgClick(product.id)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />

                <p style={{ color: "#bdbdbd" }}>Price: ₹{product.price}</p>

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
                  }}
                >
                  {isLiked ? "💔 Unlike" : "❤️ Like"}
                </button>

                {/* 🛒 Add to Cart */}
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
                  }}
                >
                  {isInCart ? "✅ Item Added" : "🛍️ Add to Cart"}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <p style={{ color: "#888", marginTop: "40px", fontSize: "18px" }}>
          No products found for this brand.
        </p>
      )}
    </div>
  );
}
