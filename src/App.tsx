import { useState } from 'react'
import './App.css'
import { useTaskStore } from './store/tasks'
import { ViewTask } from './ViewTask'

function App() {
  const [value, setValue]= useState('')
  const { tasks, addTask }=useTaskStore()

  const handleAddTarefa = (e) => {
    e.preventDefault()
    addTask(value)
    setValue('')
  }

  return (
    <>
     <section>
      <h2>Total de tarefas  {tasks.length}</h2>

      <form onSubmit={handleAddTarefa} style={{display:"flex", gap:"2rem", flexDirection:"column"}}>
        <input type="text" placeholder='Adicione uma nova tarefa'
        style={{padding:"2rem"}}
        value={value}
         onChange={(e)=>setValue(e.target.value)} />
        <button type='submit'>Adicionar</button>
      </form>

     <ViewTask/>
     </section>
    </>
  )
}

export default App
