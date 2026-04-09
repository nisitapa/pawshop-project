import express from "express";
import database from "./service/database.js";
import dotenv from 'dotenv';
import cors from "cors";
import bodyParser from "body-parser";
import memberRoute from "./routes/memberRoute.js";
import productRoute from "./routes/productRoute.js";
import cartRoute from "./routes/cartRoute.js";
import adminRoute from "./routes/adminRoute.js"; // เพิ่มการนำเข้า adminRoute
import swaggerUI from "swagger-ui-express";
import yaml from "yaml";
// ใช้ File
import fs from "fs";

dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT;
app.use(bodyParser.json());
app.use("/img_pd", express.static("img_pd"));
app.use("/img_mem", express.static("img_mem"));
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:5174', 'http://127.0.0.1:5174'], // เพิ่มโดเมนที่อนุญาต
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(productRoute);
app.use(memberRoute);
app.use(cartRoute);
app.use(adminRoute); // เพิ่มเส้นทางสำหรับแอดมิน

// swagger
const swaggerfile = fs.readFileSync('service/swagger.yaml', 'utf-8');
const swaggerDoc = yaml.parse(swaggerfile);
// กำหนด path ที่จะให้เรียกหน้า Document ขึ้นมา
app.use('/', swaggerUI.serve, swaggerUI.setup(swaggerDoc));

// app.get('/', (req, res) => {
//     console.log(`GET / requested`)
//     res.status(200).json(
//         { message: "Request OK" }
//     )
// });

app.listen(port, () => {
    console.log(`Server is running on PORT:${port}`);
});