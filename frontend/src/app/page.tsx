"use client"
import { useState, useEffect } from "react"
import TodoForm from "../components/TodoForm"
import TodoList from "../components/TodoList"
import type {Todo} from "../types/todo"

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001"

export default function Home() {
  // State
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [todos, setTodos] = useState<Todo[]>([])

  // fetch Todos when the page loads
  useEffect(() => {
    async function fetchTodos() {
      try{
        const response = await fetch(`${BACKEND_URL}/todos`)
        if ( !response.ok ){
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        const data = await response.json()
        setTodos(data.todos)
      } catch (error) {
        console.error(error)
      }
    }
    fetchTodos()
  }, [])

  // Event handlers
  // Create Todo
  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (title.trim() === "") {
      alert("Title cannot be empty")
      return
    }

    try{
      const response = await fetch(`${BACKEND_URL}/todos`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          title: title,
          description: desc
        })
      })

      if ( !response.ok ) {
        throw new Error(`Create Todo unsuccessful! Status code: ${response.status}`)
      }

      const data = await response.json()
      setTodos([...todos, data.todo])
      setTitle("")
      setDesc("")
    } catch (error) {
      console.error(error)
    }
  }

  // Update Todo
  async function handleToggleTodo(id: string, isDone: boolean){
    const updatedTodos = todos.map((todo) => {
      if (id == todo.id) {
        return {...todo, isDone: isDone}
      }
      return todo
    })

    try{
      const response = await fetch(`${BACKEND_URL}/todos/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          isDone: isDone
        })
      })

      if ( !response.ok ) {
        throw new Error(`Update Todo unsuccessful! Status code: ${response.status}`)
      }

      setTodos(updatedTodos)

    } catch (error) {
      console.error(error)
    }
  }

  async function handleSave(id: string, updatedTitle: string, updatedDesc: string){
    try{
      const response = await fetch(`${BACKEND_URL}/todos/${id}`, {
        method: "PATCH",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
          title: updatedTitle,
          description: updatedDesc
        })
      })
      if ( !response.ok ){
        throw new Error(`Update unsuccessful! Status code: ${response.status}`)
      }
      const data = await response.json()

      setTodos(
        todos.map((todo) => {
          if (id === todo.id) {
            return data
          }
          return todo
        })
      )
      return true
    } catch (error) {
      console.error(error)
      return false
    }
  }

  // Delete Todo
  async function handleDelete(id: string){
    const remainingTodo = todos.filter((todo) => todo.id !== id)

    try{
      const response = await fetch(`${BACKEND_URL}/todos/${id}`, {
        method: "DELETE"
      })
      if ( !response.ok ) {
        throw new Error(`Delete Todo unsuccessful! Status code: ${response.status}`)
      }
      setTodos(remainingTodo)
    } catch (error) {
      console.error(error)
    }
  }

  // Render UI
  return (
    <div className="bg-[#F7F4EC] text-black w-full px-5 py-10 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <header className="flex justify-between items-center mb-7">
          <h1 className="text-2xl font-bold">Today's Task</h1>
          <img src="/images/img.webp" width="70" height="100" alt="japan countryside image" />
        </header>
        <section className="mb-10">
          <h2 className="text-xl font-semibold">Ohayou gozaimasu</h2>
          <p className="w-3/4">Take a deep breath of the morning air, and without rushing, let's spend the day mindfully one step at a time.</p>
        </section>
        <TodoForm 
          title={title} 
          setTitle={setTitle}
          handleSubmit={handleSubmit}
          desc={desc}
          setDesc={setDesc}
        />

        <TodoList
          todos={todos}
          handleToggleTodo={handleToggleTodo}
          handleSave={handleSave}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
}
