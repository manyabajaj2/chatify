import express from "express";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/messages.routes.js";

const app = express();


app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)


app.listen(PORT, () => console.log("server running on port:" + PORT))

