import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProductPage.css";

function ProductPage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  // โหลดหมวดหมู่สินค้า
  useEffect(() => {
    axios.get("http://localhost:8080/categories").then((res) => {
      setCategories(res.data); // [{ Category: "ผ้าม่าน DIMOUT" }, ...]
    });
  }, []);

  // โหลดสินค้าตามหมวดหมู่
  const loadProducts = (categoryName) => {
    setActiveCategory(categoryName);

    axios
      .get(`http://localhost:8080/products/category/${categoryName}`)
      .then((res) => {
        setProducts(res.data);
      });
  };

  return (
    <div className="product-container">

      {/* Sidebar หมวดหมู่สินค้า */}
      <div className="sidebar">
        <h3>หมวดหมู่สินค้า</h3>

        {categories.map((cat, index) => (
          <div
            key={index}
            className={`category-item ${
              activeCategory === cat.Category ? "active" : ""
            }`}
            onClick={() => loadProducts(cat.Category)}
          >
            {cat.Category}
          </div>
        ))}
      </div>

      {/* พื้นที่แสดงสินค้า */}
      <div className="product-list">
        {products.length === 0 ? (
          <p className="empty">กรุณาเลือกหมวดหมู่สินค้า</p>
        ) : (
          products.map((product) => (
            <div className="product-card" key={product.ProductID}>
              <div className="img-box">
                <img src={product.Image} alt={product.Name} />
              </div>
              <h4>{product.Name}</h4>
              <p className="price">{product.Price} บาท</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductPage;
