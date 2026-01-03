import { useState } from 'react'
import './App.css'
import Taskitem from './taskitem'
import CompleteItem from './CompleteItem'
function App() {
  
    const [newtask, setnewtask] = useState('')
    const [myTask, setMyTask]=useState(['task1'])
    const[completedTask, setCompletedTask]=useState([])
function handleInput(e){
let newValue=e.target.value
setnewtask(newValue)

}

function addTask(){
  setMyTask(prev=>[...prev, newtask])
 setnewtask("")
}

function deleteTask(taskname){
  let afterDeleteTask= myTask.filter(x=>x!=taskname)
  setMyTask(afterDeleteTask)
}

function completedTasks( taskname){
  let completedTask=myTask.filter(x=>x==taskname)
  let afterFilteringTask=myTask.filter(x=>x!=taskname)
    setMyTask(afterFilteringTask)

  setCompletedTask(prev=>[...prev, completedTask[0]])
}
  return (
  <div className="main-body d-flex justify-content-center align-items-center">
  <div className="todo-list-maindiv  ">
    <h3>My Todo-List</h3>
  <div>
    <div className='todo-task-input d-flex justify-content-center align-items-center' >
      <div className="form-floating">
        <input type="email" className="form-control" id="floatingInput" placeholder="enter todo list" onChange={(e)=>{
       
        handleInput(e)
        }} value={newtask}/>
        <label htmlFor="floatingInput">todo list</label>
     </div>
      <button className='btn btn-primary btn-sm' onClick={()=>{addTask()}}>+</button>

    </div>
  
    <ul className='tasks-list'>
   <h2>Tasks</h2>
      {
        myTask.map((task, index)=> <Taskitem taskname={task} key={index} deleteTask={deleteTask} completedTask={completedTasks}/>)
      }

    </ul>

     <ul className='tasks-list'>
   <h2>completed Tasks</h2>
      {
        completedTask.map((task, index)=> <CompleteItem taskname={task} key={index} />)
      }

    </ul>
 
  </div>
  </div>

  </div>
  )
}

export default App
