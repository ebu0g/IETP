import express from "express"
import { config } from "dotenv"
import http from "http"
import authRoutes from "./routes/authRoutes.js"
import transactionRoutes from "./routes/transactionRoutes.js"
import rewardRoutes from "./routes/rewardRoutes.js"
import userRoutes from "./routes/userRoutes.js"

config()

const app = express()
const server = http.createServer(app)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth",authRoutes)
app.use("/api/transactions",transactionRoutes)
app.use("/api/rewards",rewardRoutes)
app.use("/api",userRoutes)





server.listen( 5001, "0.0.0.0", () => {
  console.log(`Server running on PORT 5001`);
});