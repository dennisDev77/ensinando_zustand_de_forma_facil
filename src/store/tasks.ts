import {create} from "zustand"

type ITask={
  id:number,
  nome:string,
}

type ITaskStore={
  tasks:ITask[],
  addTask: (task:string)=>void,
  removerTask:(id:number)=>void,
  editarTask:(id:number, nome:string)=>void,
}

export const useTaskStore=create<ITaskStore>((set)=>({
  tasks:[
    { id:1, nome:"Estudar React"},
  ],

  addTask:(task:string)=>(set((state)=>({
    tasks:[...state.tasks,{id:state.tasks.length +1, nome:task}]
  }))),

  removerTask:(id:number)=>(set((state)=>({
    tasks:state.tasks.filter((item)=>item.id!==id)
  }))),
  
  editarTask:(id:number, nome:string)=>(set((state)=>({
    tasks:state.tasks.map(item=>item.id===id?{...item, nome}:item)
  })))
}))