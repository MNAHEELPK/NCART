import { useContext, useState, useEffect, useRef } from "react";
import { myContext } from "../context";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const { products, like, setLike, cart, setCart, currentUser } = useContext(myContext); // ✅ added currentUser
  const [searchQuery, setSearchQuery] = useState("");
  const [searchProducts, setSearchProducts] = useState(products);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sortOrder, setSortOrder] = useState("");
  const nav = useNavigate();
  const autoSlideRef = useRef(null);

  const slides = [
    {
      id: 0,
      title: "Ncart New Arrivals",
      subtitle: "Shop the latest electronics, fashion & more",
      cta: "Shop Now",
      bg: "linear-gradient(90deg,#0f172a 0%, #0f172a 55%, #111827 100%)",
      accent: "#7b68ee",
      image: "/images/iphone.jpeg",
      imageStyle: { width: 360, right: 40, bottom: 10 },
      link: "/product/2",
    },
    {
      id: 1,
      title: "Ncart Big Festive Sale!",
      subtitle: "Up to 70% OFF on top brands",
      cta: "Grab Deals",
      bg: "linear-gradient(90deg,#ff7a18 0%, #af002d 100%)",
      accent: "#ffd166",
      image: "/images/gucci.jpeg",
      imageStyle: { width: 420, right: 40, bottom: 0 },
      link: "/product/10",
    },
    {
      id: 2,
      title: "Electronics Zone",
      subtitle: "Top deals on TVs, speakers, and smart gadgets",
      cta: "Explore Electronics",
      bg: "linear-gradient(90deg,#03045e 0%, #0077b6 100%)",
      accent: "#00c896",
      image: "/images/lg.jpeg",
      imageStyle: { width: 520, right: 0, bottom: 0 },
      link: "/products/lg",
    },
    {
      id: 3,
      title: "Trending Fashion",
      subtitle: "Step into style — sneakers & luxury wear",
      cta: "Shop Fashion",
      bg: "linear-gradient(90deg,#4b006e 0%, #a200ff 100%)",
      accent: "#ff6b6b",
      image: "/images/puma.jpeg",
      imageStyle: { width: 360, right: 40, bottom: 10 },
      link: "/products/puma",
    },
    {
      id: 4,
      title: "Smartphone Zone",
      subtitle: "Get the best smartphones at unbeatable prices!",
      cta: "See Phones",
      bg: "linear-gradient(90deg,#001219 0%, #005f73 100%)",
      accent: "#ffd166",
      image: "/images/iphone.jpeg",
      imageStyle: { width: 380, right: 40, bottom: 10 },
      link: "/product/2",
    },
  ];

  // ✅ Sort + Product refresh
  useEffect(() => {
    let sortedProducts = [...products];
    if (sortOrder === "asc") sortedProducts.sort((a, b) => a.price - b.price);
    else if (sortOrder === "desc") sortedProducts.sort((a, b) => b.price - a.price);
    setSearchProducts(sortedProducts);
  }, [products, sortOrder]);

  useEffect(() => {
    autoSlideRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(autoSlideRef.current);
  }, [slides.length]);

  // ❤️ Like button (login required)
  function handleLike(productData) {
    if (!currentUser) {
      alert("⚠️ Please login to add items to your wishlist.");
      nav("/login");
      return;
    }

    if (like.includes(productData)) {
      setLike(like.filter((product) => product !== productData));
    } else {
      setLike([...like, productData]);
    }
  }

  // 🛒 Add to cart (login required)
  function handleAddToCart(productData) {
    if (!currentUser) {
      alert("⚠️ Please login to add items to your cart.");
      nav("/login");
      return;
    }

    const existing = cart.find((item) => item.id === productData.id);
    if (existing) {
      alert("This item is already in your cart!");
    } else {
      setCart([...cart, { ...productData, qty: 1 }]);
      alert("Item added to cart!");
    }
  }

  function handleSearch(e) {
    const query = e.target.value;
    setSearchQuery(query);
    const filtered = products.filter((product) => {
      return (
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.brand.toLowerCase().includes(query.toLowerCase()) ||
        (product.category || "").toLowerCase().includes(query.toLowerCase()) ||
        product.price.toString().includes(query) ||
        (product.description || "").toLowerCase().includes(query.toLowerCase())
      );
    });
    setSearchProducts(filtered);
  }

  const brands = [...new Set(products.map((product) => product.brand || "Unknown"))];
  function handleSelect(e) {
    const query = e.target.value;
    nav(`/products/${query}`);
  }

  function handleImgClick(pId) {
    nav(`/product/${pId}`);
  }

  function shadeHex(hex, percent) {
    try {
      if (!hex || hex[0] !== "#") return hex;
      const num = parseInt(hex.slice(1), 16);
      let r = (num >> 16) + percent;
      let g = ((num >> 8) & 0x00ff) + percent;
      let b = (num & 0x0000ff) + percent;
      r = Math.max(Math.min(255, r), 0);
      g = Math.max(Math.min(255, g), 0);
      b = Math.max(Math.min(255, b), 0);
      return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
    } catch {
      return hex;
    }
  }

  const bannerOuter = {
    width: "100%",
    maxWidth: "1200px",
    margin: "20px auto",
    height: "380px",
    position: "relative",
    overflow: "hidden",
    borderRadius: "12px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
  };

  const slidesWrapper = {
    display: "flex",
    height: "100%",
    width: `${100 * slides.length}%`,
    transform: `translateX(-${currentIndex * (100 / slides.length)}%)`,
    transition: "transform 1s cubic-bezier(.25,.8,.25,1)",
  };

  const arrowCommon = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 10,
    width: 45,
    height: 45,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    border: "none",
    cursor: "pointer",
    color: "#fff",
    fontSize: 22,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.3s",
  };

  const dotContainer = {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    bottom: 12,
    display: "flex",
    gap: 8,
    zIndex: 10,
  };

  return (
    <div style={{ backgroundColor: "#0e0e0e", color: "#fff", minHeight: "100vh" }}>
      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#111",
          padding: "12px 28px",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{ fontSize: "22px", fontWeight: "bold", cursor: "pointer" }}
          onClick={() => nav("/home")}
        >
          🛍️ Ncart
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <Link to="/wishlist" style={{ color: "#ccc", textDecoration: "none" }}>
            Wishlist
          </Link>
          <Link to="/cart" style={{ color: "#ccc", textDecoration: "none" }}>
            Cart
          </Link>
          <Link to="/settings" style={{ color: "#ccc", textDecoration: "none" }}>
            Settings
          </Link>
        </div>
      </header>

      {/* Banner (same as before) */}
      <div style={bannerOuter}>
        <div style={slidesWrapper}>
          {slides.map((s) => (
            <div
              key={s.id}
              style={{
                width: `${100 / slides.length}%`,
                background: s.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "30px",
                position: "relative",
                cursor: "pointer",
              }}
              onClick={(e) => {
                if (e.target.tagName.toLowerCase() !== "button") nav(s.link);
              }}
            >
              <div>
                <h2 style={{ fontSize: "32px", color: s.accent }}>{s.title}</h2>
                <p style={{ color: "#eee" }}>{s.subtitle}</p>
                <button
                  onClick={() => nav(s.link)}
                  style={{
                    background: `linear-gradient(90deg, ${s.accent}, ${shadeHex(
                      s.accent,
                      -30
                    )})`,
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "20px",
                    color: "#111",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {s.cta}
                </button>
              </div>
              <img
                src={s.image}
                alt={s.title}
                style={{
                  width: s.imageStyle.width,
                  position: "absolute",
                  right: s.imageStyle.right,
                  bottom: s.imageStyle.bottom,
                  borderRadius: 12,
                  transition: "transform 0.4s ease",
                }}
              />
            </div>
          ))}
        </div>
        <button
          aria-label="Previous"
          style={{ ...arrowCommon, left: 15 }}
          onClick={() =>
            setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
          }
        >
          ❮
        </button>
        <button
          aria-label="Next"
          style={{ ...arrowCommon, right: 15 }}
          onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
        >
          ❯
        </button>
        <div style={dotContainer}>
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrentIndex(i)}
              style={{
                width: currentIndex === i ? 12 : 8,
                height: currentIndex === i ? 12 : 8,
                borderRadius: "50%",
                background:
                  currentIndex === i ? "#fff" : "rgba(255,255,255,0.3)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>

      {/* Search + Sort (unchanged) */}
      <div style={{ textAlign: "center", marginTop: "25px" }}>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearch}
          placeholder="🔎 Search products..."
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            width: "220px",
            backgroundColor: "#2a2a2a",
            color: "#fff",
          }}
        />
        <select
          onChange={handleSelect}
          style={{
            marginLeft: "10px",
            padding: "10px",
            borderRadius: "8px",
            background: "#2a2a2a",
            color: "#fff",
            border: "none",
            outline: "none",
          }}
        >
          <option value="">Select Brand</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "10px",
            borderRadius: "8px",
            background: "#2a2a2a",
            color: "#fff",
            border: "none",
            outline: "none",
          }}
        >
          <option value="">Sort by Price</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      {/* Products (same look) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          justifyContent: "center",
          marginTop: "40px",
        }}
      >
        {searchProducts.map((product) => {
          const isLiked = like.includes(product);
          const isInCart = cart.some((item) => item.id === product.id);
          return (
            <div
              key={product.id}
              style={{
                width: "250px",
                background: "#1a1a1a",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(255,255,255,0.05)",
                padding: "15px",
                textAlign: "center",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              <h3>{product.brand}</h3>
              <h4>{product.name}</h4>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
                onClick={() => handleImgClick(product.id)}
              />
              <p>₹{product.price}</p>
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
                {isInCart ? "✅ Added" : "🛍️ Add Cart"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Footer same as before */}
      <footer
        style={{
          backgroundColor: "#111111",
          color: "#bdbdbd",
          textAlign: "center",
          padding: "40px 20px",
          marginTop: "60px",
          borderTop: "1px solid #222",
        }}
      >
        <p style={{ fontSize: "14px", color: "#999" }}>
          © {new Date().getFullYear()} Ncart. All rights reserved.
        </p>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "6px" }}>
          Built with ❤️ by Ncart Team
        </p>
      </footer>
    </div>
  );
}
