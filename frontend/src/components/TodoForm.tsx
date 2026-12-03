type TodoFormProps = {
    title: string
    setTitle: (value: string) => void
    desc: string
    setDesc: (value: string) => void
    handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => Promise<void>
}

export default function TodoForm({title, setTitle, desc, setDesc, handleSubmit}: TodoFormProps){
    return(
        <form 
            className="grid sm:grid-rows-2 grid-rows-3 grid-flow-col grid-cols-1 sm:grid-cols-2 sm:grid-cols-[minmax(0,1fr)_150px] gap-x-4 gap-y-2 rounded-2xl bg-[#EFEAE1] p-2 mb-10" 
            onSubmit={handleSubmit}
        >
            <input 
                className="bg-[#FFFFFF] pl-3 py-1 rounded-xl focus:outline-none"
                placeholder="What needs to be done today..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input 
                className="bg-[#FFFFFF] pl-3 py-1 rounded-xl focus:outline-none"
                placeholder="Add a description (optional)"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
            />
            <button className="sm:row-span-2 row-span-1 text-white font-semibold bg-[#5B7B8C] rounded-xl hover:bg-[#8FA2AC]" 
                type="submit">
                    Add Task
                </button>
        </form>
    )
}

