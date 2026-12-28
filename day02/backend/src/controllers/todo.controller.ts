import type { Request, Response } from "express"
import * as todoService from "../services/todo.service.js";
import { HttpError } from "../lib/http-error.js";

export const getTodos = async (req: Request, res: Response) => {
    const todos = await todoService.findTodos()
    res.json(todos)
}

export const createTodo = async (req: Request, res: Response) => {
    try {
        const { title } = req.body
        const todos = await todoService.createTodo(title)
        res.json(todos)
    } catch (error) {
        if (error instanceof HttpError) {
            res.status(error.status).json({ message: error.message })
            return
        }
        res.status(500).json({ message: "서버 오류입니다." })
    }
}

export const patchTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { title, done } = req.body
        const todos = await todoService.updateTodo(Number(id), { title, done })
        res.json(todos)
    } catch (error) {
        if (error instanceof HttpError) {
            res.status(error.status).json({ message: error.message })
            return
        }
        res.status(500).json({ message: "서버 오류입니다." })
    }
}

export const deleteTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const todos = await todoService.deleteTodo(Number(id))
        res.json(todos)
    } catch (error) {
        if (error instanceof HttpError) {
            res.status(error.status).json({ message: error.message })
            return
        }
        res.status(500).json({ message: "서버 오류입니다." })
    }
}