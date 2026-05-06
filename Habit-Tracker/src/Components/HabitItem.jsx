// Displays each habit //

import { useState } from "react"



function HabitItem({ habit, toggleHabit, deleteHabit, editHabit}) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(habit.text)
  return (
    <div className="flex gap-8 items-center justify-between bg-blue-950 px-4 py-3 rounded-lg w-full mt-3">

      <div className="flex items-center gap-3">

       <input
          type="checkbox"
          checked={habit.completed}
          onChange={() => toggleHabit(habit.id)}
        />

        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
            if (e.key === "Enter") {
                editHabit(habit.id, editText)
                 setIsEditing(false)
                }
            }}
            className="text-white bg-blue-950 px-2 py-1 rounded border border-gray-600 focus:outline-none"
          />
        ) : (
          <span className={`text-lg text-white ${habit.completed ? "line-through text-gray-700" : ""}`}>
            {habit.text}
          </span>
        )}
      </div>
      
      <div className="flex gap-3">

        {isEditing ? (
          <button
            onClick={() => {
              editHabit(habit.id, editText)
              setIsEditing(false)
            }}
            className="text-green-400"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-yellow-400"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteHabit(habit.id)}
          className="text-red-700 hover:text-red-400 font-medium hover:cursor-pointer"
        >
          Delete
        </button>
      </div>

    </div>
  )
}

export default HabitItem