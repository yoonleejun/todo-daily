import express from "express";
import cors from "cors";
import todoRouter from "./routes/todo.route.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/todos", todoRouter);

app.listen(4000, () => {
    console.log("서버 실행 중: http://localhost:4000");
});