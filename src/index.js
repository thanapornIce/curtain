import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'; 

// 1. หา Element ที่มี id="root" ใน index.html
const container = document.getElementById('root');
const root = createRoot(container);

// 2. สั่งให้ React นำคอมโพเนนต์ App ไปแสดงผลที่ตำแหน่งนั้น
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);