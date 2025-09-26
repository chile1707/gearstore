import React, { useState, useEffect } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/cart")
      .then((res) => res.json())
      .then((data) => setCartItems(data));
  }, []);

  const handleCheckout = () => {
    alert("Thanh toán thành công!");
    setCartItems([]);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Giỏ hàng</h2>
      {cartItems.length === 0 ? (
        <p>Giỏ hàng trống.</p>
      ) : (
        <div className="bg-white p-4 shadow rounded">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between border-b py-2">
              <span>{item.product.name}</span>
              <span>
                {item.quantity} × {item.product.price.toLocaleString("vi-VN")} ₫
              </span>
            </div>
          ))}
          <div className="flex justify-end mt-4">
            <button
              onClick={handleCheckout}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Thanh toán
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
