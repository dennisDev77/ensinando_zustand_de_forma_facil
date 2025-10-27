import { useTaskStore } from "./store/tasks"

export const ViewTask = () => {
  const { tasks, removerTask, editarTask }=useTaskStore()

  return (
    <div>
        <h2>Lista das minha tarfeas</h2>
       <div style={{display:"flex", flexDirection:"column", gap:"1rem"}}>
        {tasks.map((item, index)=>(
          <div key={index} style={{border:"1px solid gray", padding:".5rem"}}>
            <p>{item.nome}</p>

            <button onClick={()=>editarTask(item.id, prompt("Editar tarefa: ", item.nome)||item.nome)}>Editar</button>

            <button onClick={()=>removerTask(item.id)}>Remover aa lista</button>
          </div>
        ))}
      </div>
    </div>
  )
}
