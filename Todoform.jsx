import { useState } from "react";

export const TodoForm=({AddTodo})=>{
 const[InputValue,setInputValue]=useState({});
    const handleFormSubmit=(event)=>{
        event.preventDefault();
        AddTodo(InputValue);
        setInputValue({id:"",content:"",checked:""});
    }
    return(
        <section className="form">
        <form onSubmit={handleFormSubmit}>
                <div>
                    <input type="text" autoComplete="off" 
                    className="todo-input"
                     value={InputValue.content} 
                     onChange={(e)=>setInputValue({id:e.target.value,content:e.target.value,checked:false})}
                     />
                </div>
                <div>
                    <button type="submit" className="todo-btn">Add Task</button>
                </div>
        </form>
        </section>
    )
}