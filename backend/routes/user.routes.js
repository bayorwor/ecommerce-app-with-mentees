import express from "express"
import { getAllUsers, addNewUser } from "../controllers/user.controllers.js"

const router = express.Router()

router.get("/users",getAllUsers)
router.post("/users",addNewUser)


export const userRoutes= router