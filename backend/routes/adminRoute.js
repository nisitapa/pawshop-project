import express from "express"
import { registerAdmin, loginAdmin, logoutAdmin } from "../controllers/adminController.js"

const router = express.Router()

router.post('/register', registerAdmin)
router.post('/login', loginAdmin)
router.get('/logout', logoutAdmin)

export default router