import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import taskRouter from "./routes/task.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config()
const app = express();
const port = process.env.PORT;
app.use(express.json());

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));


app.use(cookieParser());
app.use("/api", authRouter);
app.use("/api/tasks", taskRouter);


app.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
});