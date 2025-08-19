import { useState } from "react";
import "./todo.css";
import {MdCheck} from "react-icons/md"
import { MdDeleteForever } from "react-icons/md";
import { TimeDate } from "./TodoTime";
import { TodoForm } from "./Todoform";
import { getLocalStorage, setLocalStorage } from "./TodoLocalStorage";

export const Todo=()=>{
    const [Task,setTask]=useState(()=>getLocalStorage());
    const handleFormSubmit=(InputValue)=>{
        const {id,content,checked}=InputValue;
       if(!content) return;
       const ifTodoContentMatched=Task.find(
        (curTask)=> curTask.content==content
       );
       if(ifTodoContentMatched){
        alert("no duplicates")
         return;
       }
       setTask((prev)=> [{id,content,checked},...prev]);
    }
    setLocalStorage(Task);
    const handleDeleteButton=(value)=>{
        const newTask=Task.filter((curElem)=> curElem.content!=value);
        setTask(newTask);
    }
    const handleCheckedButton=(content)=>{
        const newTask=Task.map((curTask)=>{
            if(curTask.content==content){
                return {...curTask, checked: !curTask.checked};
            }
            else{
                return curTask;
            }
        });
        setTask(newTask);
    }
    const handleDeleteAll=()=>{
        setTask([]);
    }
    return(
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>
                <TimeDate/>
            </header>
            <TodoForm AddTodo={handleFormSubmit}/>
            <section className="MyList">
                <ul>
             {Task.map((curr)=>{
                 return(
                    <li key={curr.id} className="todo-item">
                     <span className={curr.checked?"checkList":"notCheckList"}>{curr.content}</span>
                     <button className="check-btn" onClick={()=>{handleCheckedButton(curr.content)}}><MdCheck/></button>
                    <button className="delete-btn" onClick={()=>{handleDeleteButton(curr.content)}}><MdDeleteForever/></button>
                </li>
             )
           })}
     </ul>
            </section>
            <footer>
                <button onClick={handleDeleteAll} className="clear-btn">Clear All</button>
            </footer>
        </section>
    )
}