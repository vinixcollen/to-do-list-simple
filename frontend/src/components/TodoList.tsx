import type {Todo} from "../types/todo"
import {useState} from "react"
import {Check, X, Pencil} from "lucide-react"

type TodoListProps = {
    todos: Todo[],
    handleToggleTodo: (id: string, isDone: boolean) => Promise<void>,
    handleSave: (id: string, updatedTitle: string, updatedDesc: string) => Promise<boolean>,
    handleDelete: (id: string) => Promise<void>
}

export default function TodoList({
    todos, 
    handleToggleTodo, 
    handleSave, 
    handleDelete, 
}: TodoListProps) {

    const [editingTodoId, setEditingTodoId] = useState<string | null>(null)
    const [updatedTitle, setUpdatedTitle] = useState("")
    const [updatedDesc, setUpdatedDesc] = useState("")

    function handleTitleEdit(id: string) {
        setEditingTodoId(id)
        const todo = todos.find((todo) => todo.id === id)
        if (todo) {
            setUpdatedTitle(todo.title)
            const description = todo.description ?? ""
            setUpdatedDesc(description)
        }
    }

    function handleCancel(){
        setUpdatedTitle("")
        setUpdatedDesc("")
        setEditingTodoId(null)
    }

    async function handleSaveClick(id: string){
        const saved = await handleSave(id, updatedTitle, updatedDesc)
        if (saved) {
            setEditingTodoId(null)
        } 
    }

    return(
        <ul className="grid gap-4">
            {todos.map((todo) => (
                <li 
                    className={`${todo.isDone ? "bg-[#EFEAE1]" : "bg-white"} items-center rounded-xl p-5 shadow-sm grid grid-cols-[30px_minmax(0,1fr)_30px_30px] gap-x-1`}
                    key={todo.id}
                >
                    {/* Checkbox */}
                    <div className="relative justify-self-start flex">
                        <input 
                            className=" appearance-none w-5 h-5 border border-[#5B7B8C] rounded-full checked:bg-[#5B7B8C]"
                            type="checkbox" 
                            checked={todo.isDone} 
                            onChange={(event) => {
                                handleToggleTodo(todo.id, event.target.checked)
                            }}
                        />
                        {todo.isDone && <Check className="absolute pl-1 pt-1 text-white w-4 h-4 pointer-events-none" strokeWidth={5} />}
                    </div>

                    {/* Title and Description */}
                    {editingTodoId === todo.id ? (
                        <div className="col-start-2 col-end-5 grid grid-cols-2 gap-2">
                            <input 
                                className="col-span-2 bg-gray-100 text-[#5B7B8C] px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B7B8C]"
                                value={updatedTitle} 
                                onChange={(e) => setUpdatedTitle(e.target.value)} 
                            />
                            <textarea 
                                className="col-span-2 bg-gray-100 text-[#5B7B8C] px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B7B8C]"
                                value={updatedDesc} 
                                onChange={(e) => setUpdatedDesc(e.target.value)} 
                            />
                            <button 
                                className="py-1 bg-[#5B7B8C] text-white rounded-md hover:bg-[#8FA2AC] font-semibold"
                                type="button" 
                                onClick={() => handleSaveClick(todo.id)}
                            >
                                Save
                            </button>
                            <button 
                                className="py-1 bg-[#9e7250]/90 rounded-md hover:bg-[#9e7250]/70 text-white font-semibold"
                                type="button" 
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                        </div>
                    ) : (
                        <div className="grid">
                            <p 
                                className={`${todo.isDone ? "text-[#5B7B8C] line-through cursor-default pointer-events-none" : "cursor-pointer"} justify-self-start font-semibold`}
                                onClick={() => todo.isDone === true || editingTodoId === todo.id ? null : handleTitleEdit(todo.id)}
                            >
                                {todo.title}
                            </p>
                            <p className={`${todo.isDone ? "line-through" : ""} text-[#5B7B8C] cursor-default`}>{todo.description}</p>
                        </div>
                    )}

                    {todo.isDone === true || editingTodoId === todo.id ? null : 
                        // Edit button
                        <button 
                            className="justify-self-center p-1 hover:text-[#5B7B8C] hover:bg-[#F7F4EC] rounded-sm"
                            onClick={() => handleTitleEdit(todo.id)}
                            aria-label={`Edit Task ${todo.title}`}
                        >
                            <Pencil size={18} strokeWidth={1} />
                        </button>
                    }

                    {editingTodoId === todo.id ? null :
                        // Delete button
                        <button 
                            className="justify-self-end col-start-4 hover:text-[#ba1a1a] hover:bg-[#ffdad6] rounded-sm"
                            onClick={() => handleDelete(todo.id)}
                            aria-label={`Delete Task ${todo.title}`}
                        >
                            <X size={24} strokeWidth={1}/>
                        </button>
                    }   
                </li>
            ))}
        </ul>
    )
}