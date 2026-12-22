import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import React, { useState } from 'react'
import TodoList from './components/TodoList';

export type Todo = {
  id: number;
  title: string;
  done: boolean;
  createdAt: string;
};

export type TodoListProps = {
  todos: Todo[]
  handleDelete: (id: number) => void
  handlePatch: ({ id, done }: { id: number, done: boolean }) => void
}

const App = () => {
  const queryClient = useQueryClient();
  const [newTitle, setNewtitle] = useState("")
  const { data: todos, isPending, isError } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await fetch("http://localhost:3000/todos");
      const data = res.json()
      return data
    }
  })

  const deleteTodoMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`http://localhost:3000/todos/${id}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("삭제 실패")
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] })
    }
  })

  const patchTodoMutation = useMutation({
    mutationFn: async ({ id, done }: { id: number, done: boolean }) => {
      const res = await fetch(`http://localhost:3000/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", },
        body: JSON.stringify({ done: !done })
      })
      if (!res.ok) throw new Error("수정 실패")
      return res.json()
    }, onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] })
    }
  })

  const newTodoMutation = useMutation({
    mutationFn: async (title: string) => {
      const res = await fetch("http://localhost:3000/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title })
      })
      if (!res.ok) throw new Error("추가 실패")
      return res.json()
    }, onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setNewtitle("");
    }
  })



  const handleEdit = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewtitle(e.target.value)
  }

  const handleDelete = (id: number) => deleteTodoMutation.mutate(id)
  const handlePatch = ({ id, done }: { id: number, done: boolean }) => patchTodoMutation.mutate({ id, done })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    newTodoMutation.mutate(newTitle);
  }
  if (isPending) {
    return <div>Loading.....</div>
  }
  if (isError) {
    return <div>Error</div>
  }
  return (
    <div>
      <h1>1일차 투두리스트</h1>
      <form onSubmit={handleSubmit}>
        <input type='text' value={newTitle} onChange={handleEdit}></input >
        <button type='submit'>추가</button>
      </form>
      <TodoList todos={todos} handleDelete={handleDelete} handlePatch={handlePatch} />
    </div>
  )
}

export default App