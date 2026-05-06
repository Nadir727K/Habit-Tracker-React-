// → Brain (stores data) //


import { useState, useEffect } from 'react'
import HabitInput from './Components/HabitInput'
import HabitItem from './Components/HabitItem'
import habitsTrackerBG from './assets/habitsTrackerBg.jpg'
import './App.css'

function App() {
  const [habits, setHabits] = useState([])

  const addHabit = (habitText) => {

    const newHabit ={
      id: Date.now(),
      text: habitText,
      completed: false
    }
    setHabits([...habits,newHabit])
  }
  const toggleHabit = (id) =>{
    const updateHabits = habits.map((habit) => {
      if(habit.id === id){
        return {...habit,completed : !habit.completed}
      }
      return habit
    })
    setHabits(updateHabits)
  }

  const deleteHabit = (id) => {
  const filteredHabits = habits.filter((habit) => habit.id !== id)
  setHabits(filteredHabits)
}
useEffect(() => {
  const savedHabits = JSON.parse(localStorage.getItem("habits"))
  if(savedHabits){
    setHabits(savedHabits)
  }
},[])
useEffect(() => {
  localStorage.setItem("habits",JSON.stringify(habits))
},[habits])


const editHabit = (id, newText) => {
  setHabits(
    habits.map((habit) =>
      habit.id === id ? { ...habit, text: newText } : habit
    )
  )
}

  return (
    <>
    <div className="min-h-screen bg-cover bg-center flex flex-col items-center pt-20" style={{backgroundImage: `url(${habitsTrackerBG})`}}>
      <h1 className="font-bold mb-6 text-black!">Habit Tracker</h1>

      <HabitInput addHabit = {addHabit}/>

      <div className="mt-6 flex flex-col items-center">
        {habits.map((habit) => (
          <HabitItem 
          key={habit.id} 
          habit={habit} 
          toggleHabit={toggleHabit} 
          deleteHabit = {deleteHabit}
          editHabit={editHabit}
          />
        ))}
      </div>
      <p className=" text-black font-bold ">Total Habits: {habits.length}</p>
    </div>
    
    </>
  )
}

export default App
