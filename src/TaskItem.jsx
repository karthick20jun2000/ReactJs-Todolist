import React from "react";
import { useState } from "react";
function Taskitem({taskname, deleteTask, completedTask}){


    return(
       <>
       
        <li className='list-items d-flex justify-content-between'>{taskname}
        
            <div className='task-btn' id="hidden"> 
          <button className='btn btn-success btn-sm' onClick={()=>{completedTask(taskname)}} >completed</button> 
          <button className='btn btn-danger btn-sm' onClick={()=>{deleteTask(taskname)}}>delete</button>
        </div>
          
      </li>
       
       </>
    )
}

export default Taskitem