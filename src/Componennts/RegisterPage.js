import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function RegisterPage() {
  const [regData, setRegData] = useState({
    Username: "",
    password: "",
    confirmPassword: "",
    email: "",
    phone: "",
    Address: "",
    acceptTerms: false,
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // ตรวจสอบเงื่อนไขเบื้องต้น
    if (!regData.acceptTerms) {
      setMessage("กรุณายอมรับข้อกำหนดและเงื่อนไขก่อนสมัครสมาชิก");
      return;
    }

    if (regData.password !== regData.confirmPassword) {
      setMessage("รหัสผ่านไม่ตรงกัน");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/register", {
        Username: regData.Username,
        password: regData.password,
        email: regData.email,
        phone: regData.phone,
        Address: regData.Address,
      });

      setMessage(res.data.message);
      if (res.data.status === "ok") {
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      console.error(err);
      setMessage("เกิดข้อผิดพลาดในการสมัครสมาชิก");
    }
  };

  return (
    <div className="flex h-screen bg-[#D4DADA] font-sans">
      {/* ฝั่งซ้าย */}
      <div
        className="w-[588px] h-full bg-cover bg-center"
        style={{ backgroundImage: "url('/คู.jpg')" }}
      ></div>

      {/* ฝั่งขวา */}
      <div className="flex-1 flex flex-col justify-center px-16 relative">
        <h1 className="text-4xl mb-2 font-semibold">ลงทะเบียน</h1>
        <p className="text-lg text-gray-600 mb-10">
          กรอกข้อมูลด้านล่างเพื่อสร้างบัญชีของคุณ
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* แถว 1: Username + Phone */}
          <div className="flex space-x-6">
            <input
              type="text"
              placeholder="ชื่อผู้ใช้"
              value={regData.Username}
              onChange={(e) =>
                setRegData({ ...regData, Username: e.target.value })
              }
              className="w-1/2 p-3 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-sky-600"
              required
            />
            <input
              type="text"
              placeholder="เบอร์โทรศัพท์"
              value={regData.phone}
              onChange={(e) =>
                setRegData({ ...regData, phone: e.target.value })
              }
              className="w-1/2 p-3 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-sky-600"
              required
            />
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="อีเมล"
            value={regData.email}
            onChange={(e) =>
              setRegData({ ...regData, email: e.target.value })
            }
            className="w-full p-3 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-sky-600"
            required
          />

          {/* แถว 2: Password + Confirm Password */}
          <div className="flex space-x-6">
            <input
              type="password"
              placeholder="รหัสผ่าน"
              value={regData.password}
              onChange={(e) =>
                setRegData({ ...regData, password: e.target.value })
              }
              className="w-1/2 p-3 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-sky-600"
              required
            />
            <input
              type="password"
              placeholder="ยืนยันรหัสผ่าน"
              value={regData.confirmPassword}
              onChange={(e) =>
                setRegData({ ...regData, confirmPassword: e.target.value })
              }
              className="w-1/2 p-3 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-sky-600"
              required
            />
          </div>

          {/* Address */}
          <input
            type="text"
            placeholder="ที่อยู่"
            value={regData.Address}
            onChange={(e) =>
              setRegData({ ...regData, Address: e.target.value })
            }
            className="w-full p-3 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-sky-600"
            required
          />

          {/* Checkbox */}
          <div className="flex items-center space-x-2 mt-3">
            <input
              type="checkbox"
              checked={regData.acceptTerms}
              onChange={(e) =>
                setRegData({ ...regData, acceptTerms: e.target.checked })
              }
              className="accent-sky-700 w-4 h-4"
            />
            <span className="text-sm text-gray-500">
              ยอมรับข้อกำหนดและเงื่อนไข
            </span>
          </div>

          {/* ปุ่มลงทะเบียน */}
          <button
            type="submit"
            className="w-1/3 mx-auto block py-2 bg-[#016191] text-white font-semibold rounded-full shadow hover:bg-sky-800 transition"
          >
            ลงทะเบียน
          </button>

          {/* ลิงก์เข้าสู่ระบบ */}
          <p className="text-sm text-gray-500 text-center mt-4">
            มีบัญชีแล้วใช่ไหม?{" "}
            <Link to="/login" className="text-sky-700 hover:underline">
              เข้าสู่ระบบเลย
            </Link>
          </p>

          {/* ข้อความแสดงผล */}
          {message && (
            <p className="text-center text-green-700 font-semibold mt-4">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
