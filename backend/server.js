import express from "express"
import { config } from "dotenv"
import http from "http"
config()

const app = express()
const server = http.createServer(app)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

server.listen( 5001, "0.0.0.0", () => {
  console.log(`Server running on PORT 5001`);
});