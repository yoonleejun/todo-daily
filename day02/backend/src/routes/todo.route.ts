import { Router } from "express";
import * as todoController from "../controllers/todo.controller.js";

const router = Router();

router.get("/", todoController.getTodos)
router.post("/", todoController.createTodo)
router.patch("/:id", todoController.patchTodo)
router.delete("/:id", todoController.deleteTodo)

export default router;