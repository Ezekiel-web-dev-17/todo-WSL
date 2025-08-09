import { Router } from "express";
import { deleteTask, getTasks, postTask, updateTask } from "../controllers/task.controller.js";

const taskRouter = Router()
taskRouter.get("/tasks", getTasks)
taskRouter.post("/tasks", postTask)
taskRouter.put("/tasks/:id", updateTask)
taskRouter.delete("/tasks/:id", deleteTask)
export default taskRouter