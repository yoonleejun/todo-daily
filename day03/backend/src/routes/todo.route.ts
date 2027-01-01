import { Router } from "express";
import *as TodoController from '../controllers/todo.controller.js'
const router = Router();


router.get("/", TodoController.getTodos)
router.post("/", TodoController.createTodo)
router.patch("/:id", TodoController.patchTodo)
router.delete("/:id", TodoController.deleteTodo)


export default router;