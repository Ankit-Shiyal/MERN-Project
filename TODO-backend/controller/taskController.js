import modelTask from "../models/TaskModel.js";
import HttpError from "../middleware/HttpError.js";

const getAllTasks = async (req, res, next) => {
    try {
        const tasks = await modelTask.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

const addTask = async (req, res, next) => {
    try {
        const { title } = req.body;

        if (!title || title.trim() === "") {
            return next(new HttpError("Task title cannot be empty", 400));
        }

        const newTask = new modelTask({
            title: title.trim(),
        });

        await newTask.save();

        res.status(201).json(newTask);
    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const deletedTask = await modelTask.findByIdAndDelete(id);

        if (!deletedTask) {
            return next(new HttpError("Task not found", 404));
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            id,
        });
    } catch (error) {
        next(new HttpError("Invalid task ID or deletion failed", 400));
    }
};

export default { getAllTasks, addTask, deleteTask };