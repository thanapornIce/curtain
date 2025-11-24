import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock, FaFacebookF, FaEnvelope } from "react-icons/fa";
import { SiLine } from "react-icons/si";

function LoginPage() {
  const [loginData, setLoginData] = useState({ Username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/login", loginData);
      setMessage(res.data.message);
      if (res.data.status === "ok") {
        localStorage.setItem("token", res.data.token);
        navigate("/home");
      }
    } catch (err) {
      console.error(err);
      setMessage("เกิดข้อผิดพลาดในการเข้าสู่ระบบ");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[#D4DADA] font-sans">
      {/* กล่องหลัก */}
      <div className="flex w-[1196px] h-[714px] bg-white shadow-md rounded-xl overflow-hidden">
        {/* ฝั่งซ้าย gradient */}
        <div className="w-[691px] flex flex-col justify-center items-center bg-gradient-to-r from-[#016191] to-[#78A7BC] text-white relative">
          <div className="absolute top-[40px] left-[60px] w-[101px] h-[90px] bg-white/20 rounded-full flex items-center justify-center shadow-md">
            <span className="text-2xl font-bold">JP</span>
          </div>
          <h1 className="text-[48px] font-medium leading-snug text-center mt-[120px] drop-shadow-md">
            ยินดีต้อนรับ
            <br />
            สู่เว็บไซต์ปรีดาผ้าม่าน
          </h1>
        </div>

        {/* ฝั่งขวา */}
        <div className="flex flex-col justify-center items-center w-[505px] relative">
          <h2 className="text-[40px] font-normal text-black mb-10 drop-shadow-md">
            เข้าสู่ระบบ
          </h2>

          {/* ฟอร์ม */}
          <form
            onSubmit={handleLogin}
            className="w-[360px] flex flex-col space-y-5"
          >
            {/* Username */}
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="ชื่อผู้ใช้"
                value={loginData.Username}
                onChange={(e) =>
                  setLoginData({ ...loginData, Username: e.target.value })
                }
                required
                className="w-full pl-10 pr-3 py-2 bg-white rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                placeholder="รหัสผ่าน"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                required
                className="w-full pl-10 pr-3 py-2 bg-white rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* จำฉันไว้ / ลืมรหัสผ่าน */}
            <div className="flex justify-between items-center text-sm text-gray-400">
              <label className="flex items-center space-x-1">
                <input type="checkbox" className="accent-sky-700" />
                <span>จำฉันไว้</span>
              </label>
              <a href="#" className="hover:underline">
                ลืมรหัสผ่าน?
              </a>
            </div>

            {/* ปุ่มเข้าสู่ระบบ */}
            <button
              type="submit"
              className="bg-[#016191] text-white py-2 rounded-full shadow-md text-lg hover:bg-sky-800 transition duration-300"
            >
              เข้าสู่ระบบ
            </button>
          </form>

          {/* หรือเข้าสู่ระบบด้วย */}
          <div className="mt-8 text-gray-400 text-sm">หรือลงทะเบียนด้วย</div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-3">
            <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100">
              <FaFacebookF className="text-blue-600" />
            </button>
            <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100">
              <SiLine className="text-green-500" />
            </button>
            <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100">
              <FaEnvelope className="text-gray-600" />
            </button>
          </div>

          {/* ลิงก์สมัครสมาชิก */}
          <p className="mt-8 text-sm text-gray-400">
            ไม่มีบัญชีใช่ไหม?{" "}
            <Link to="/register" className="text-sky-600 hover:underline">
              ลงทะเบียนเลย
            </Link>
          </p>

          {message && (
            <p className="mt-4 text-sm text-green-600 font-semibold">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
