import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors())
app.use(express.json())

app.get("/todos", async (req, res) => {
    const todos = await prisma.todo.findMany({
        orderBy: { id: "asc" }
    })
    res.json(todos);
})

app.post('/todos', async (req, res) => {
    const { title } = req.body
    if (!title) {
        res.status(400).json({ message: "제목이 없습니다." })
        return
    }
    const todo = await prisma.todo.create({
        data: { title }
    })
    res.status(200).json(todo);
})

app.patch("/todos/:id", async (req, res) => {
    const { id } = req.params
    const { title, done } = req.body
    const findTodos = await prisma.todo.findUnique({
        where: { id: Number(id) }
    })
    if (!findTodos) {
        res.status(404).json({ message: "수정 본이 없습니다." })
        return
    }
    const updateTodo = await prisma.todo.update({
        where: { id: Number(id) },
        data: { title, done }
    })
    res.status(201).json({ message: "수정 성공했습니다." })
})

app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params
    const findTodos = await prisma.todo.findUnique({
        where: { id: Number(id) }
    })
    if (!findTodos) {
        res.status(404).json({ message: "삭제 본이 없습니다." })
        return
    }
    await prisma.todo.delete({
        where: { id: Number(id) }
    })
    res.json({ message: "삭제 성공했습니다." })

})

app.listen(3000, () => {
    console.log("서버 실행 중: http://localhost:3000");
});