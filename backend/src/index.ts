import { PrismaClient } from "@prisma/client";
import express from "express";
import cors from "cors";

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/todos", async (req, res) => {
    const todos = await prisma.todo.findMany({ orderBy: { id: "asc" } });
    res.json(todos)
})

app.post("/todos", async (req, res) => {
    const { title } = req.body;
    if (!title) {
        res.status(400).json({ message: "title이 필요합니다." })
        return
    }
    const todo = await prisma.todo.create({
        data: { title }
    })
    res.status(201).json(todo)
})

app.patch("/todos/:id", async (req, res) => {
    const id = Number(req.params.id);
    const exists = await prisma.todo.findUnique({ where: { id } });
    if (!exists) {
        res.status(404).json({ message: "없는 할 일이에요" });
        return;
    }
    const { title, done } = req.body;
    const todo = await prisma.todo.update({
        where: { id },
        data: {
            ...(typeof title === "string" && { title }),
            ...(typeof done === "boolean" && { done }),
        },
    });
    res.json(todo);
});

// 삭제
app.delete("/todos/:id", async (req, res) => {
    const id = Number(req.params.id);
    const exists = await prisma.todo.findUnique({ where: { id } });
    if (!exists) {
        res.status(404).json({ message: "없는 할 일이에요" });
        return;
    }
    await prisma.todo.delete({ where: { id } });
    res.status(204).end();
});

app.listen(3000, () => {
    console.log("서버 실행 중: http://localhost:3000");
});