"use client"
import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react'

type Todo = { id: number; title: string; done: boolean };

type Props = {
    todo: Todo;
};

const TodoItems = ({ todo }: Props) => {
    const queryClient = useQueryClient()
    const [isEdit, setIsEdit] = useState(false)
    const [draft, setDraft] = useState(todo.title)
    const toggleMutation = useMutation({
        mutationKey: ["todos"],
        mutationFn: async ({ id, done }: { id: number, done: boolean }) => {
            const res = await fetch(`http://localhost:4000/todos/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ done: !done })
            });
            const result = await res.json();
            return result
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] })
        }
    })

    const deleteMutation = useMutation({
        mutationKey: ["todos"],
        mutationFn: async (id: number) => {
            await fetch(`http://localhost:4000/todos/${id}`, {
                method: "DELETE"
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] })
        }
    })

    const editMutation = useMutation({
        mutationKey: ["todos"],
        mutationFn: async ({ id, title }: { id: number, title: string }) => {
            const res = await fetch(`http://localhost:4000/todos/${id}`, {
                method: "PATCH",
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
            setIsEdit(false)
        }
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDraft(e.target.value)
    }

    const handleToggle = (id: number, title: string, done: boolean) => {
        toggleMutation.mutate({ id, done })
    }

    const handleDelte = (id: number) => {
        deleteMutation.mutate(id)
    }


    if (isEdit) {
        return (
            <div>
                <input value={draft} onChange={handleChange} ></input >
                <button onClick={() => {
                    editMutation.mutate({ id: todo.id, title: draft })
                }}>저장</button>
                <button onClick={() => {
                    setIsEdit(false)
                }}>취소</button>
            </div >
        );
    }
    return (
        <div>
            <span onClick={() => {
                handleToggle(todo.id, todo.title, todo.done)
            }}>{todo.title}</span>
            <span>{todo.done ? "Done" : "Not Done"}</span>
            <button onClick={() => {
                setDraft(todo.title)
                setIsEdit(true)
            }}>수정</button>
            <button onClick={() => {
                handleDelte(todo.id)
            }}>삭제</button>
        </div>
    );
};

export default TodoItems;