import { HttpError } from "../lib/http-error.js"
import *as TodoService from "../services/todo.service.js"
import type { Request, Response } from "express"

export const getTodos = async (req: Request, res: Response) => {
    const todos = await TodoService.findTodos()
    res.status(200).json(todos)
}

export const createTodo = async (req: Request, res: Response) => {
    try {
        const { title } = req.body
        const todos = await TodoService.AddTodo(title)
        res.status(201).json(todos)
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
        const todos = await TodoService.updateTodos(Number(id), { title, done })
        res.status(200).json(todos)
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
        const todos = await TodoService.deleteTodos(Number(id))
        res.status(200).json(todos)
    } catch (error) {
        if (error instanceof HttpError) {
            res.status(error.status).json({ message: error.message })
            return
        }
        res.status(500).json({ message: "서버 오류입니다." })
    }
}


