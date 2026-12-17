import mongoose from "mongoose";

const taskScheme = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Task title is required"],
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const modelTask = mongoose.model("task", taskScheme);

export default modelTask;