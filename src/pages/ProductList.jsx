import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);

  // Map ID sản phẩm sang link ảnh online
  const productImages = {
    1: "https://dlcdnwebimgs.asus.com/gain/3F9E77D6-8FA4-40B1-8A11-72B6D7F8E0D0",
    2: "https://resource.logitechg.com/content/dam/gaming/en/products/g502-hero/g502-hero-gallery-1.png",
    3: "https://keychron.com/cdn/shop/products/keychron-k2-hot-swappable-wireless-mechanical-keyboard-1_1800x1800.jpg",
    4: "https://hyperx.com/cdn/shop/products/hyperx-cloud-ii-gaming-headset-red-3.png",
    5: "https://images.samsung.com/is/image/samsung/p6pim/levant/ls32ag550emxzn/gallery/levant-odyssey-g5-ls32ag550emxzn-530307199?$650_519_PNG$",
  };

  // Lấy dữ liệu sản phẩm từ backend
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              width: "250px",
              textAlign: "center",
              background: "#fff",
            }}
          >
            <img
              src={product.image_url || productImages[product.id]} // Ưu tiên lấy ảnh từ DB, fallback sang link online
              alt={product.name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <h3>{product.name}</h3>
            <p>
              <b>{product.price.toLocaleString()} đ</b>
            </p>
            <p>Stock: {product.stock}</p>
            <button
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
