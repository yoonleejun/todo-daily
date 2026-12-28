import { prisma } from "../lib/prisma.js"

export const findAll = async () => {
    return await prisma.todo.findMany({
        orderBy: { id: "asc" }
    })
}

export const findById = async (id: number) => {
    return await prisma.todo.findUnique({
        where: { id }
    })
}

export const create = async (title: string) => {
    return await prisma.todo.create({
        data: { title }
    })
}

export const update = async (id: number, data: { title?: string, done?: boolean }) => {
    return await prisma.todo.update({
        where: { id },
        data
    })
}

export const deleteById = async (id: number) => {
    return await prisma.todo.delete({
        where: { id }
    })
}

