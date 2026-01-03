import React from "react";
import Taskitem from "./taskitem";

function CompleteItem({taskname}){
   
return(
    <>
    <ul className='tasks-list'>
    <li className="comple">  
        {taskname}
</li>
    </ul>
    
    </>
)
}

export default CompleteItem