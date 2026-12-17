import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/db.js";
import taskRouter from "./router/taskRouter.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRouter);

app.get("/", (req, res) => {
    res.json({ message: "hello from server" });
});

app.use((req, res, next) => {
    return next(new HttpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    res.status(error.statusCode || 500).json({
        message: error.message || "internal server error",
    });
});

const port = process.env.PORT || 5000;

async function serverStart() {
    try {
        const connect = await connectDB();
        if (!connect) {
            console.log("failed to connect DB");
            process.exit(1);
        }

        app.listen(port, (err) => {
            if (err) {
                return console.log(err.message);
            }
            console.log(`server running on port ${port}`);
        });
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}

serverStart();