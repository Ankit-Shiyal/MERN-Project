import express from "express";
import taskController from "../controller/taskController.js";

const router = express.Router();

router.get("/", taskController.getAllTasks);
router.post("/", taskController.addTask);
router.delete("/:id", taskController.deleteTask);

export default router;