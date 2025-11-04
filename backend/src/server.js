import express from "express";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const PORT = process.env.PORT || 3000;

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/messages.routes.js";

const app = express();
const __dirname = path.resolve;


app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)

//make ready for deployment
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
}

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"))
})


app.listen(PORT, () => console.log("server running on port:" + PORT))

