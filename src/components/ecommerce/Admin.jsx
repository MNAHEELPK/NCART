import { useContext, useState } from "react";
import { myContext } from "../context";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const {
    user = [],
    setUser,
    products = [],
    setProducts,
    orders = [],
    setOrders,
  } = useContext(myContext);

  const nav = useNavigate();

  const [newProduct, setNewProduct] = useState({
    name: "",
    brand: "",
    price: "",
    image: "",
    category: "",
    description: "",
  });

  const [editingProduct, setEditingProduct] = useState(null); // ✅ track which product is being edited
  const [editData, setEditData] = useState({}); // ✅ temp edit data

  // --- Delete User ---
  function handleDeleteUser(email) {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updated = user.filter((u) => u.email !== email);
      setUser(updated);
      localStorage.setItem("users", JSON.stringify(updated));
      alert("User deleted successfully!");
    }
  }

  // --- Delete Product ---
  function handleDeleteProduct(id) {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem("products", JSON.stringify(updated));
      alert("Product deleted successfully!");
    }
  }

  // --- Add Product ---
  function handleAddProduct() {
    if (!newProduct.name || !newProduct.brand || !newProduct.price || !newProduct.image) {
      alert("⚠️ Please fill all product details!");
      return;
    }

    const newProd = {
      id: Date.now(),
      ...newProduct,
      price: Number(newProduct.price),
      image: newProduct.image.startsWith("/images/")
        ? newProduct.image
        : `/images/${newProduct.image}`,
      qty: 1,
      category: newProduct.category || "general",
      description: newProduct.description || "No description available",
    };

    const updated = [...products, newProd];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    alert("✅ Product added successfully!");
    setNewProduct({
      name: "",
      brand: "",
      price: "",
      image: "",
      category: "",
      description: "",
    });
  }

  // --- Start Editing Product ---
  function handleEditProduct(product) {
    setEditingProduct(product.id);
    setEditData({ ...product });
  }

  // --- Save Edited Product ---
  function handleSaveEdit() {
    const updated = products.map((p) =>
      p.id === editingProduct ? { ...p, ...editData } : p
    );
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    setEditingProduct(null);
    alert("✅ Product updated successfully!");
  }

  // --- Cancel Edit ---
  function handleCancelEdit() {
    setEditingProduct(null);
  }

  // --- Delete Order ---
  function handleDeleteOrder(index) {
    if (window.confirm("Delete this order?")) {
      const updated = [...orders];
      updated.splice(index, 1);
      setOrders(updated);
      localStorage.setItem("orders", JSON.stringify(updated));
      alert("Order deleted successfully!");
    }
  }

  // --- Styles ---
  const pageStyle = {
    backgroundColor: "#0e0e0e",
    color: "#fff",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "Poppins, sans-serif",
  };

  const sectionStyle = {
    background: "#1a1a1a",
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "30px",
    boxShadow: "0 0 20px rgba(255,255,255,0.05)",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  };

  const thStyle = {
    background: "#2a2a2a",
    color: "#fff",
    padding: "10px",
    borderBottom: "1px solid #333",
  };

  const tdStyle = {
    padding: "10px",
    textAlign: "center",
    borderBottom: "1px solid #333",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #7b68ee, #6a5acd)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "6px 12px",
    cursor: "pointer",
    margin: "3px",
  };

  return (
    <div style={pageStyle}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1>🛠️ Admin Dashboard</h1>
        <button
          style={{
            background: "linear-gradient(135deg, #ff6b6b, #ff3b3b)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 14px",
            cursor: "pointer",
          }}
          onClick={() => nav("/home")}
        >
          ⬅️ Back to Home
        </button>
      </div>

      {/* Dashboard Summary */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <div style={sectionStyle}>
          <h3>👥 Total Users</h3>
          <h1>{user?.length || 0}</h1>
        </div>
        <div style={sectionStyle}>
          <h3>🛍️ Total Products</h3>
          <h1>{products?.length || 0}</h1>
        </div>
        <div style={sectionStyle}>
          <h3>📦 Total Orders</h3>
          <h1>{orders?.length || 0}</h1>
        </div>
      </div>

      {/* User Management */}
      <div style={sectionStyle}>
        <h2>👤 User Management</h2>
        {user?.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {(user || []).map((u) => (
                <tr key={u.email}>
                  <td style={tdStyle}>{u.email}</td>
                  <td style={tdStyle}>
                    <button
                      style={{
                        ...buttonStyle,
                        background: "linear-gradient(135deg, #ff6b6b, #ff3b3b)",
                      }}
                      onClick={() => handleDeleteUser(u.email)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Product Management */}
      <div style={sectionStyle}>
        <h2>🛒 Product Management</h2>

        {/* Add Product */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            style={{
              padding: "8px",
              margin: "5px",
              borderRadius: "6px",
              border: "none",
              background: "#2a2a2a",
              color: "#fff",
            }}
          />
          <input
            type="text"
            placeholder="Brand"
            value={newProduct.brand}
            onChange={(e) =>
              setNewProduct({ ...newProduct, brand: e.target.value })
            }
            style={{
              padding: "8px",
              margin: "5px",
              borderRadius: "6px",
              border: "none",
              background: "#2a2a2a",
              color: "#fff",
            }}
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
            style={{
              padding: "8px",
              margin: "5px",
              borderRadius: "6px",
              border: "none",
              background: "#2a2a2a",
              color: "#fff",
            }}
          />
          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
            style={{
              padding: "8px",
              margin: "5px",
              borderRadius: "6px",
              border: "none",
              background: "#2a2a2a",
              color: "#fff",
            }}
          />
          <input
            type="text"
            placeholder="Image name (e.g. iphone.jpeg)"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
            style={{
              padding: "8px",
              margin: "5px",
              borderRadius: "6px",
              border: "none",
              background: "#2a2a2a",
              color: "#fff",
              width: "200px",
            }}
          />
          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
            style={{
              padding: "8px",
              margin: "5px",
              borderRadius: "6px",
              border: "none",
              background: "#2a2a2a",
              color: "#fff",
              width: "300px",
            }}
          />
          <button style={buttonStyle} onClick={handleAddProduct}>
            ➕ Add Product
          </button>
        </div>

        {/* Product List */}
        {products?.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Brand</th>
                <th style={thStyle}>Price</th>
                <th style={thStyle}>Image</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {(products || []).map((p) => (
                <tr key={p.id}>
                  {editingProduct === p.id ? (
                    <>
                      <td style={tdStyle}>{p.id}</td>
                      <td style={tdStyle}>
                        <input
                          value={editData.name}
                          onChange={(e) =>
                            setEditData({ ...editData, name: e.target.value })
                          }
                        />
                      </td>
                      <td style={tdStyle}>
                        <input
                          value={editData.brand}
                          onChange={(e) =>
                            setEditData({ ...editData, brand: e.target.value })
                          }
                        />
                      </td>
                      <td style={tdStyle}>
                        <input
                          value={editData.price}
                          type="number"
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              price: e.target.value,
                            })
                          }
                        />
                      </td>
                      <td style={tdStyle}>
                        <input
                          value={editData.image}
                          onChange={(e) =>
                            setEditData({ ...editData, image: e.target.value })
                          }
                        />
                      </td>
                      <td style={tdStyle}>
                        <button
                          style={{
                            ...buttonStyle,
                            background:
                              "linear-gradient(135deg, #00c896, #00a86b)",
                          }}
                          onClick={handleSaveEdit}
                        >
                          Save
                        </button>
                        <button
                          style={{
                            ...buttonStyle,
                            background:
                              "linear-gradient(135deg, #ff6b6b, #ff3b3b)",
                          }}
                          onClick={handleCancelEdit}
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={tdStyle}>{p.id}</td>
                      <td style={tdStyle}>{p.name}</td>
                      <td style={tdStyle}>{p.brand}</td>
                      <td style={tdStyle}>₹{p.price}</td>
                      <td style={tdStyle}>
                        <img
                          src={p.image}
                          alt={p.name}
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "6px",
                          }}
                        />
                      </td>
                      <td style={tdStyle}>
                        <button
                          style={{
                            ...buttonStyle,
                            background:
                              "linear-gradient(135deg, #00c896, #00a86b)",
                          }}
                          onClick={() => handleEditProduct(p)}
                        >
                          Edit
                        </button>
                        <button
                          style={{
                            ...buttonStyle,
                            background:
                              "linear-gradient(135deg, #ff6b6b, #ff3b3b)",
                          }}
                          onClick={() => handleDeleteProduct(p.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Orders Management */}
      <div style={sectionStyle}>
        <h2>📦 Orders Management</h2>
        {orders?.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>#</th>
                <th style={thStyle}>Product</th>
                <th style={thStyle}>Brand</th>
                <th style={thStyle}>Price</th>
                <th style={thStyle}>Qty</th>
                <th style={thStyle}>Total</th>
                <th style={thStyle}>Ordered By</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {(orders || []).map((order, index) => (
                <tr key={index}>
                  <td style={tdStyle}>{index + 1}</td>
                  <td style={tdStyle}>{order.name}</td>
                  <td style={tdStyle}>{order.brand}</td>
                  <td style={tdStyle}>₹{order.price}</td>
                  <td style={tdStyle}>{order.qty || 1}</td>
                  <td style={tdStyle}>₹{order.price * (order.qty || 1)}</td>
                  <td style={tdStyle}>{order.userEmail || "Unknown"}</td>
                  <td style={tdStyle}>{order.date || "-"}</td>
                  <td style={tdStyle}>
                    <button
                      style={{
                        ...buttonStyle,
                        background:
                          "linear-gradient(135deg, #ff6b6b, #ff3b3b)",
                      }}
                      onClick={() => handleDeleteOrder(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
