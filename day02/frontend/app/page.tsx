"use client"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import React, { useState } from 'react'
import TodoItems from './components/TodoItems'

type Todo = {
  id: number,
  title: string,
  done: boolean
}

const page = () => {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState("")
  const { data, isPending, isError } = useQuery<Todo[]>({
    queryKey: ["todos"], queryFn: async () => {
      const res = await fetch("http://localhost:4000/todos");
      const result = await res.json();
      return result
    }
  })
  const createMutation = useMutation({
    mutationKey: ["todos"],
    mutationFn: async (title: string) => {
      const res = await fetch("http://localhost:4000/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
      });
      const result = await res.json();
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] })
      setTitle("")
    }
  })




  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createMutation.mutate(title)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
  }

  if (isPending) {
    return <div>loading...</div>
  }
  if (isError) {
    return <div>Error...</div>
  }
  return (
    <div>
      <h1>Todo List</h1>
      {data.map((todo) => (
        <TodoItems key={todo.id} todo={todo} />
      ))
      }
      <form onSubmit={handleSubmit}>
        <input className="border border-gray-300 rounded px-3 py-2 mr-1" value={title} onChange={handleChange} ></input>
        <button type="submit" className="border border-gray-300 rounded px-3 py-2">추가</button>
      </form>
    </div >
  )
}

export default page