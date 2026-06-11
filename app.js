import express from "express"
import userRouter from "./routes/userRoutes.js"
const app = expree()

app.use("/users",userRouter)
export default app