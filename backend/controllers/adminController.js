import database from "../service/database.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'img_admin');
    },
    filename: function (req, file, cb) {
        const filename = `${req.body.adminEmail}.jpg`;
        cb(null, filename);
    }
});
const upload = multer({
    storage: storage,
}).single('file');

export async function uploadAdmin(req, res) {
    console.log("Upload Admin Image");
    upload(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        res.status(200).json({ message: 'File uploaded successfully!' });
    });
}

export async function registerAdmin(req, res) {
    console.log(`POST /REGISTER ADMIN is requested!!`);
    console.log("Request Body:", req.body);
    try {
        if (!req.body.adminEmail || !req.body.adminName || !req.body.password) {
            console.log("❌ Missing fields:", req.body);
            return res.status(400).json({ success: false, message: "adminEmail, adminName, and password are required" });
        }

        // ตรวจสอบว่า adminEmail มีอยู่ในฐานข้อมูลหรือยัง
        const existsResult = await database.query({
            text: `SELECT EXISTS (SELECT 1 FROM admin WHERE "adminEmail" = $1) AS "exists"`,
            values: [req.body.adminEmail]
        });

        if (existsResult.rows[0].exists) {
            console.log(`❌ Email ${req.body.adminEmail} already exists`);
            return res.status(400).json({ success: false, message: `adminEmail ${req.body.adminEmail} already exists` });
        }

        const saltround = 11;
        const pwdHash = await bcrypt.hash(req.body.password, saltround);

        // ลองเพิ่มการ log การ insert ข้อมูล
        const insertResult = await database.query({
            text: `INSERT INTO admin ("adminEmail", "adminName", "dutyId", "adminHash")
                   VALUES ($1, $2, $3, $4)`,
            values: [
                req.body.adminEmail,
                req.body.adminName,
                req.body.duty || 'default',
                pwdHash
            ]
        }).catch(err => {
            console.error("Database Insert Error:", err); // log ข้อผิดพลาดในการ insert
            return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการลงทะเบียนผู้ดูแล' });
        });

        console.log("Insert result:", insertResult); // log ผลลัพธ์ของการ insert

        console.log("✅ Admin registered successfully!");
        res.json({ success: true, message: 'Admin registered successfully!' });
    } catch (err) {
        console.error("❌ Error during registerAdmin:", err);
        res.status(500).json({ success: false, message: err.message });
    }
}

export async function loginAdmin(req, res) {
    console.log(`POST /LOGIN ADMIN is requested!!`);
    try {
        if (!req.body.loginname || !req.body.password) {
            return res.json({ login: false, message: 'Email and password are required' });
        }

        const existsResult = await database.query({
            text: `SELECT EXISTS (SELECT 1 FROM admin WHERE "adminEmail" = $1) AS "exists"`,
            values: [req.body.loginname]
        });

        if (!existsResult.rows[0].exists) {
            return res.json({ login: false, message: 'Admin not found' });
        }

        const result = await database.query({
            text: `SELECT * FROM admin WHERE "adminEmail" = $1`,
            values: [req.body.loginname]
        });

        const loginok = await bcrypt.compare(req.body.password, result.rows[0].adminHash);

        if (loginok) {
            const theuser = {
                adminEmail: result.rows[0].adminEmail,
                adminName: result.rows[0].adminName,
                dutyId: result.rows[0].dutyId
            };
            const secret_key = process.env.SECRET_KEY;
            const token = jwt.sign(theuser, secret_key, { expiresIn: '1h' });
            res.cookie('token', token, {
                maxAge: 3600000,
                secure: true,
                sameSite: "none"
            });
            res.json({ login: true, message: 'Login successful' });
        } else {
            res.clearCookie('token', {
                secure: true,
                sameSite: "none"
            });
            res.json({ login: false, message: 'Invalid credentials' });
        }
    } catch (err) {
        console.error("Login Error:", err);
        return res.json({ login: false, message: err.message });
    }
}

export async function logoutAdmin(req, res) {
    console.log(`GET /LOGOUT ADMIN is requested!!`);
    try {
        res.clearCookie('token', {
            secure: true,
            sameSite: "none"
        });
        res.json({ login: false, message: 'Logged out successfully' });
    } catch (err) {
        console.error("Logout Error:", err);
        return res.json({ error: err.message });
    }
}
