import React, { useEffect, useState } from "react";


function CartPage() {
  const [cart, setCart] = useState([]);
  const userID = 1; // mock user (ควรเอาจาก JWT localStorage)

  useEffect(() => {
    fetch(`http://localhost:8080/cart/${userID}`)
      .then(res => res.json())
      .then(data => setCart(data));
  }, []);

  const updateQty = (cartID, qty) => {
    fetch("http://localhost:8080/cart/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartID: cartID, quantity: qty })
    }).then(() => {
      setCart(
        cart.map(i => (i.CartID === cartID ? { ...i, quantity: qty } : i))
      );
    });
  };

  const removeItem = (cartID) => {
    fetch(`http://localhost:8080/cart/remove/${cartID}`, {
      method: "DELETE",
    })
      .then(() => {
        setCart(cart.filter(i => i.CartID !== cartID));
      });
  };

  const total = cart.reduce((sum, item) => sum + (item.Price * item.quantity), 0);

  return (
    <div className="cart-container">
      <h1>ตะกร้าของคุณ</h1>

      <div className="cart-content">

        <div className="cart-left">
          {cart.map(item => (
            <div key={item.CartID} className="cart-item">
              <img src={item.Image} alt="" />

              <div className="info">
                <h3>{item.Name}</h3>
                <p>฿{item.Price.toLocaleString()}</p>
              </div>

              <div className="qty-box">
                <button onClick={() => updateQty(item.CartID, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item.CartID, item.quantity + 1)}>+</button>
              </div>

              <div className="sum">
                ฿{(item.Price * item.quantity).toLocaleString()}
              </div>

              <button className="delete-btn" onClick={() => removeItem(item.CartID)}>
                X
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>สรุปคำสั่งซื้อ</h3>
          <p>จำนวนรายการ: {cart.length}</p>
          <p>ยอดรวม: ฿{total.toLocaleString()}</p>

          <button className="checkout-btn">
            ดำเนินการชำระเงิน
          </button>
        </div>

      </div>
    </div>
  );
}

export default CartPage;
