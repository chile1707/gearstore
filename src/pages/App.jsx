import React, { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const products = [
    {
      id: 1,
      name: "Laptop Gaming Asus ROG Strix",
      price: 32000000,
      image:
        "https://cdn.tgdd.vn/Products/Images/44/307633/asus-rog-strix-g16-g614ji-n4025w-thumb-600x600.jpg",
    },
    {
      id: 2,
      name: "Chuột Logitech G502 Hero",
      price: 1200000,
      image:
        "https://cdn.tgdd.vn/Products/Images/86/227163/chuot-gaming-logitech-g502-hero-16000-dpi-thumb-600x600.jpg",
    },
    {
      id: 3,
      name: "Bàn phím cơ Keychron K2",
      price: 2200000,
      image:
        "https://product.hstatic.net/200000722513/product/gearvn-ban-phim-co-keychron-k2-v2-hot-swappable-jbl-01_d71f0c790d2d4d4ebdc745c78f5cbb56.jpg",
    },
    {
      id: 4,
      name: "Tai nghe HyperX Cloud II",
      price: 1900000,
      image:
        "https://product.hstatic.net/200000722513/product/gearvn-tai-nghe-hyperx-cloud-ii-red-4_6fdb6f13a89148979f47e9d34f5ff23d.jpg",
    },
    {
      id: 5,
      name: 'Màn hình Samsung Odyssey G5 32"',
      price: 8500000,
      image:
        "https://cdn.tgdd.vn/Products/Images/5698/240461/samsung-odyssey-g5-32-inch-165hz-1ms-lc32g55tqwnxza-thumb-600x600.jpg",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div>
      {/* Header */}
      <header
        style={{
          background: "#111",
          padding: "15px",
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>⚡ GearStore</h1>
        <nav>
          <a href="#" style={{ color: "#fff", marginRight: "20px" }}>
            Trang chủ
          </a>
          <a href="#" style={{ color: "#fff", marginRight: "20px" }}>
            Sản phẩm
          </a>
          <button
            onClick={() => setShowCart(!showCart)}
            style={{
              background: "red",
              color: "#fff",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            🛒 Giỏ hàng ({cart.length})
          </button>
        </nav>
      </header>

      {/* Banner */}
      <section
        style={{ textAlign: "center", padding: "30px", background: "#f5f5f5" }}
      >
        <h2>🔥 Chào mừng đến GearStore - Nơi gaming bắt đầu!</h2>
        <p>Chọn cho mình thiết bị tốt nhất để chiến game cùng bạn bè</p>
      </section>

      {/* Products */}
      <section style={{ padding: "30px" }}>
        <h2>Sản phẩm nổi bật</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#fff",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
              <h3>{product.name}</h3>
              <p style={{ color: "red", fontWeight: "bold" }}>
                {product.price.toLocaleString("vi-VN")} đ
              </p>
              <button
                onClick={() => addToCart(product)}
                style={{
                  padding: "10px 15px",
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Thêm vào giỏ
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Modal */}
      {showCart && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            right: "20px",
            width: "300px",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
            zIndex: 1000,
          }}
        >
          <h3>🛒 Giỏ hàng</h3>
          {cart.length === 0 ? (
            <p>Chưa có sản phẩm</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {cart.map((item, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "10px",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      marginRight: "10px",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: "bold" }}>{item.name}</p>
                    <p style={{ margin: 0, color: "red" }}>
                      {item.price.toLocaleString("vi-VN")} đ
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(index)}
                    style={{
                      background: "red",
                      color: "#fff",
                      border: "none",
                      padding: "5px 8px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Footer */}
      <footer
        style={{
          background: "#111",
          color: "#fff",
          padding: "20px",
          marginTop: "30px",
          textAlign: "center",
        }}
      >
        <p>© 2025 GearStore. Tất cả các quyền được bảo lưu.</p>
      </footer>
    </div>
  );
}

export default App;
