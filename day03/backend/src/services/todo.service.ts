import { HttpError } from "../lib/http-error.js"
import * as TodoRepository from "../repositories/todo.repository.js"

export const findTodos = async () => {
    return await TodoRepository.findAll()
}

export const findTodo = async (id: number) => {
    if (!id) {
        throw new HttpError(400, "id가 없습니다.")
    }
    return await TodoRepository.findById(id)
}

export const AddTodo = async (title: string) => {
    if (!title) {
        throw new HttpError(400, "title이 없습니다.")
    }
    return await TodoRepository.createTodo(title)
}

export const updateTodos = async (id: number, data: { title?: string, done?: boolean }) => {
    const todo = await TodoRepository.findById(id)
    if (!todo) {
        throw new HttpError(404, "id가 없습니다.")
    }
    return TodoRepository.updateTodo(id, data)
}


export const deleteTodos = async (id: number) => {
    const todo = await TodoRepository.findById(id)
    if (!todo) {
        throw new HttpError(404, "id가 없습니다.")
    }
    return TodoRepository.deleteById(id)
}