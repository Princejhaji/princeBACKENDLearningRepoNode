import express from "express"
import connectDB from "./db/index.js"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.user(express.json({limit: "20kb"}))
app.user(express.urlencoded({extended: true , limit: "16kb"}))
app.user(cookieParser())




export { app }