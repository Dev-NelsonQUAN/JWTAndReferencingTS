import express, { Express } from "express"
// import connectDB from "./config/db"
import configDB from "./config/db"
import "dotenv/config"
// import { bookRouter } from "./routes"
import userRouter  from "./routes/userRoutes"
import bookRouter from "./routes/bookRoutes"

const app: Express = express()
const PORT = process.env.PORT

configDB()
app.use(express.json())
app.use("/api/user", userRouter)
app.use("/api/book", bookRouter)


app.listen(PORT, () => {
    console.log("This is running on", new Date().toString())
})




