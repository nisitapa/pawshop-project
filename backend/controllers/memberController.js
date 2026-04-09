import database from "../service/database.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import multer from "multer"
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'img_mem')
    },
    filename: function (req, file, cb) {
        const filename = `${req.body.memEmail}.jpg`
        cb(null, filename)
    }
})
const upload = multer({
    storage: storage,
}).single('file');

export async function uploadMember(req, res) {
    console.log("Upload Member Image")
    upload(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        res.status(200).json({ message: 'File uploaded successfully!' });
    });
}

export async function postMember(req, res) {
    console.log(`POST /MEMBER is requested!!`)
    try {
        if (req.body.memEmail == null || req.body.memName == null) {
            return res.json(
                { regist: false, message: 'memEmail or memName is required' }
            )
        }

        const existsResult = await database.query({
            text: `SELECT EXISTS (SELECT * FROM members WHERE "memEmail" = $1)`,
            values: [req.body.memEmail]
        })

        if (existsResult.rows[0].exists) {
            return res.json(
                { regist: false, message: `memEmail ${req.body.memEmail} is Exists` }
            )
        }

        const pwd = req.body.password
        const saltround = 11
        const pwdHash = await bcrypt.hash(pwd, saltround)
        const result = await database.query({
            text: `INSERT INTO members ("memEmail","memName","memHash")
                 VALUES ($1,$2,$3)`,
            values: [
                req.body.memEmail,
                req.body.memName,
                pwdHash
            ]
        })
        res.json({ regist: true, message: 'Regis OK!!' })
    }
    catch (err) {
        return res.json(
            { regist: false, message: err }
        )
    }
}

export async function loginMember(req, res) {
    console.log(`POST /LOGIN MEMBER is requested!!`)
    try {
        if (req.body.loginname == null || req.body.password == null) {
            return res.json(
                { login: false }
            )
        }

        const existsResult = await database.query({
            text: `SELECT EXISTS (SELECT * FROM members WHERE "memEmail" = $1)`,
            values: [req.body.loginname]
        })

        if (!existsResult.rows[0].exists) {
            return res.json(
                { login: false }
            )
        }

        const result = await database.query({
            text: `SELECT * FROM members WHERE "memEmail" = $1`,
            values: [req.body.loginname]
        })

        const loginok = await bcrypt.compare(req.body.password, result.rows[0].memHash)

        if (loginok) {
            const theuser = {
                memEmail: result.rows[0].memEmail,
                memName: result.rows[0].memName,
                dutyId: result.rows[0].dutyId
            }
            const secret_key = process.env.SECRET_KEY
            const token = jwt.sign(theuser, secret_key, { expiresIn: '1h' })
            res.cookie('token', token, {
                maxAge: 3600000,
                secure: true,
                sameSite: "none"
            })
            res.json(
                { login: true }
            )
        }
        else {
            res.clearCookie('token', {
                secure: true,
                sameSite: "none"
            })
            res.json(
                { login: false }
            )
        }
    }

    catch (err) {
        return res.json(
            { login: false }
        )
    }
}

export async function logoutMember(req, res) {
    console.log(`GET /LOGOUT MEMBER is requested!!`)
    try {
        res.clearCookie('token', {
            secure: true,
            sameSite: "none"
        })
        res.json(
            { login: false }
        )
    }
    catch (err) {
        return res.json(
            { error: err }
        )
    }
}