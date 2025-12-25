import express from "express"
import cors from "cors";
import { config } from "dotenv"
import http from "http"
import authRoutes from "./routes/authRoutes.js"
import transactionRoutes from "./routes/transactionRoutes.js"
import rewardRoutes from "./routes/rewardRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import { connectDB, disConnectDB } from "./config/db.js"
import cookieParser from "cookie-parser"
config()
connectDB()
const app = express()
app.use(cors()); 

const server = http.createServer(app)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use("/api/auth",authRoutes)
app.use("/api/transactions",transactionRoutes)
app.use("/api/rewards",rewardRoutes)
app.use("/api",userRoutes)





server.listen( 5001, "0.0.0.0", () => {
  console.log(`Server running on PORT 5001`);
});



// Handle unhandled promise rejections (e.g., database connection errors)
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  server.close(async () => {
    await disConnectDB();
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disConnectDB();
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully");
  server.close(async () => {
    await disConnectDB();
    process.exit(0);
  });
});