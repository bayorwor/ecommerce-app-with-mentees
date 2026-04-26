import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()
import { connectDB } from "./config/connectdb.js"
import { userRoutes } from "./routes/user.routes.js"

connectDB()

// CREATING AN INSTANCE OF EXPRESS
const app = express()

// middlewares
app.use(express.json())

// routes
app.use("/",userRoutes)

const port = process.env.PORT

// LISTENING TO A PORT
app.listen(port,()=>console.log("Server started on PORT 8000"))