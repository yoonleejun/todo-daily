import { HttpError } from "../lib/http-error.js";
import * as todoRepository from "../repositories/todo.repository.js";

export const findTodos = () => {
    return todoRepository.findAll()
}

export const findTodo = (id: number) => {
    return todoRepository.findById(id)
}

export const createTodo = (title: string) => {
    if (!title) {
        throw new HttpError(400, "할 일 제목은 필수입니다.");
    }
    return todoRepository.create(title)
}

export const updateTodo = async (id: number, data: { title?: string, done?: boolean }) => {
    const todo = await todoRepository.findById(id);
    if (!todo) {
        throw new HttpError(404, "할 일을 찾을 수 없습니다.");
    }
    return todoRepository.update(id, data)
}

export const deleteTodo = async (id: number) => {
    const todo = await todoRepository.findById(id);
    if (!todo) {
        throw new HttpError(404, "할 일을 찾을 수 없습니다.");
    }
    return todoRepository.deleteById(id)
}