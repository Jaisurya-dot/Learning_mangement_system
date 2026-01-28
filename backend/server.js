import express, { json } from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./db_config/db.js"
import authRouter from "./routers/auth.router.js"

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 8000

// Routes
app.use('/api/auth', authRouter)

// Health check route
app.get('/', (req, res) => {
    res.json({ message: 'LMS API is running', status: 'success' })
}) 

app.listen(PORT, () => {
    connectDB()
    console.log(`Server running on http://localhost:${PORT}`)
})