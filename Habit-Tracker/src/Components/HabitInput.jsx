// → Takes user input //

import { useState } from 'react'

function HabitInput({addHabit}) {
    const [input, setInput] = useState("")

    const handleAdd = () => {
        if(!input.trim()) return
        addHabit(input)
        setInput("")
    }
  return (
    <div className="flex gap-3 mt-4 w-1/2">
      <input
        type="text"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        onKeyDown={(e)=>{
            if(e.key === "Enter"){
                handleAdd()
            }
        }}
        placeholder="Enter a habit..."
        className="flex-1 px-4 py-2 rounded-lg bg-white border-3 border-blue-700 text-black focus:outline-none"
      />

      <button 
      onClick={handleAdd}
      className=" text-white bg-blue-500 border-3 border-blue-700 hover:bg-blue-950 hover: cursor-pointer px-4 py-2 rounded-lg font-semibold transition">
        Add
      </button>
    </div>
  )
}

export default HabitInput