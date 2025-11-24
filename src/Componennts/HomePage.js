import React from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Welcome!</h2>
      <p>คุณเข้าสู่ระบบสำเร็จแล้ว </p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default HomePage;
