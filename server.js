const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const saltRounds = 10;
const secret = 'Fullstack-Login-2025';

// ========================== MySQL ==========================
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'curtain_db'
});

connection.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to MySQL Database');
});

// ========================== ลงทะเบียน ==========================
app.post('/register', async (req, res) => {
    try {
        const { Username, password, email, phone, Address } = req.body;

        if (!Username || !password || !email) {
            return res.json({ status: 'error', message: 'กรุณากรอกข้อมูลให้ครบ' });
        }

        const [existingUser] = await connection.promise().query(
            'SELECT Username FROM user WHERE Username = ?',
            [Username]
        );

        if (existingUser.length > 0) {
            return res.json({ status: 'error', message: 'ชื่อผู้ใช้นี้ถูกใช้ไปแล้ว' });
        }

        const hashedPassword = await bcrypt.hash(password, saltRounds);

        await connection.promise().execute(
            'INSERT INTO user (Username, password, email, phone, Address) VALUES (?, ?, ?, ?, ?)',
            [Username, hashedPassword, email, phone, Address]
        );

        res.json({ status: 'ok', message: 'สมัครสมาชิกสำเร็จ!' });

    } catch (err) {
        console.error('Register Error:', err);
        res.json({ status: 'error', message: 'เกิดข้อผิดพลาดในระบบ' });
    }
});

// ========================== ล็อคอิน ==========================
app.post('/login', async (req, res) => {
    try {
        const { Username, password } = req.body;

        if (!Username || !password) {
            return res.json({ status: 'error', message: 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน' });
        }

        const [users] = await connection.promise().query(
            'SELECT * FROM user WHERE Username = ?',
            [Username]
        );

        if (users.length === 0) {
            return res.json({ status: 'error', message: 'ไม่พบบัญชีนี้' });
        }

        const user = users[0];
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.json({ status: 'error', message: 'รหัสผ่านไม่ถูกต้อง' });
        }

        const token = jwt.sign({ Username: user.Username, UserID: user.UserID }, secret, {
            expiresIn: '1h'
        });

        res.json({ status: 'ok', token });

    } catch (err) {
        console.error('Login Error:', err);
        res.json({ status: 'error', message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' });
    }
});

// ========================== สินส้า ==========================
app.get('/categories', async (req, res) => {
    try {
        const [rows] = await connection.promise().query(
            "SELECT DISTINCT Category FROM products"
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "ดึงหมวดหมู่ไม่สำเร็จ" });
    }
});

app.get('/products/category/:categoryName', async (req, res) => {
    try {
        const { categoryName } = req.params;

        const [rows] = await connection.promise().query(
            "SELECT * FROM products WHERE Category = ?",
            [categoryName]
        );

        res.json(rows);

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "โหลดสินค้าล้มเหลว" });
    }
});

app.get('/product/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await connection.promise().query(
            "SELECT * FROM products WHERE ProductID = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.json({ status: "error", message: "ไม่พบสินค้า" });
        }

        res.json(rows[0]);

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "โหลดสินค้าไม่สำเร็จ" });
    }
});

// ========================== แนะนำสินค้า ==========================
app.get('/recommend/:productId', async (req, res) => {
    try {
        const { productId } = req.params;

        const [product] = await connection.promise().query(
            "SELECT * FROM products WHERE ProductID = ?",
            [productId]
        );

        if (product.length === 0) {
            return res.json({ status: "error", message: "ไม่พบสินค้าหลัก" });
        }

        const main = product[0];

        const [recommend] = await connection.promise().query(
            `
            SELECT * FROM products
            WHERE ProductID != ?
              AND (Category = ? OR Color = ? OR Pattern = ?)
            LIMIT 6
            `,
            [main.ProductID, main.Category, main.Color, main.Pattern]
        );

        res.json(recommend);

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "แนะนำสินค้าไม่สำเร็จ" });
    }
});

// ========================== ตระกร้า ==========================
app.post('/cart/add', async (req, res) => {
    try {
        const { userID, productID, quantity } = req.body;

        if (!userID || !productID) {
            return res.json({ status: "error", message: "ข้อมูลไม่ครบ" });
        }

        const [check] = await connection.promise().query(
            "SELECT * FROM cart WHERE userID = ? AND productID = ?",
            [userID, productID]
        );

        if (check.length > 0) {
            await connection.promise().query(
                "UPDATE cart SET quantity = quantity + ? WHERE userID = ? AND productID = ?",
                [quantity, userID, productID]
            );
        } else {
            await connection.promise().query(
                "INSERT INTO cart (userID, productID, quantity) VALUES (?, ?, ?)",
                [userID, productID, quantity]
            );
        }

        res.json({ status: "ok", message: "เพิ่มเข้าตะกร้าแล้ว" });

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "เพิ่มสินค้าไม่สำเร็จ" });
    }
});

app.get('/cart/:userID', async (req, res) => {
    try {
        const { userID } = req.params;

        const [rows] = await connection.promise().query(`
            SELECT 
                cart.CartID, 
                cart.quantity, 
                products.ProductID,
                products.Name,
                products.Price,
                products.Image
            FROM cart
            JOIN products ON cart.ProductID = products.ProductID
            WHERE cart.userID = ?
        `, [userID]);

        res.json(rows);

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "โหลดตะกร้าไม่สำเร็จ" });
    }
});

app.delete('/cart/remove/:cartID', async (req, res) => {
    try {
        const { cartID } = req.params;

        await connection.promise().query(
            "DELETE FROM cart WHERE CartID = ?",
            [cartID]
        );

        res.json({ status: "ok", message: "ลบสินค้าแล้ว" });

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "ลบสินค้าไม่สำเร็จ" });
    }
});

app.put('/cart/update', async (req, res) => {
    try {
        const { cartID, quantity } = req.body;

        await connection.promise().query(
            "UPDATE cart SET quantity = ? WHERE CartID = ?",
            [quantity, cartID]
        );

        res.json({ status: "ok", message: "อัปเดตจำนวนแล้ว" });

    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: "อัปเดตสินค้าไม่สำเร็จ" });
    }
});

// ========================== SERVER START ==========================
app.listen(8080, () => {
    console.log("Server running → http://localhost:8080");
});
