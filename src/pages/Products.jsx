import React, { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const addToCart = (id) => {
    fetch(`http://localhost:8080/api/cart/add/${id}`, { method: "POST" })
      .then((r) => {
        if (!r.ok) return r.text().then(t => { throw new Error(t) });
        alert("Đã thêm vào giỏ!");
      })
      .catch((err) => alert("Lỗi: " + err.message));
  };

  return (
    <div>
      <h2 className="page-title">Danh sách sản phẩm</h2>
      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <div className="card-image">
              <img src={p.imageUrl || "/placeholder.png"} alt={p.name} />
            </div>
            <h3>{p.name}</h3>
            <p className="price">{p.price?.toLocaleString()} ₫</p>
            <p>Stock: {p.stock}</p>
            <button className="btn" onClick={() => addToCart(p.id)}>Thêm vào giỏ</button>
          </div>
        ))}
      </div>
    </div>
  );
}
