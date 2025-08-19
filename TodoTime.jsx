import { useState } from "react";

export const TimeDate=()=>{
    const [DateTime,setDateTime]=useState("");
     const getDateTime=()=>{
       const now=new Date();
    const formattedDate=now.toLocaleDateString();
    const formattedTime=now.toLocaleTimeString();
    setDateTime(`${formattedDate}-${formattedTime}`);
    }
    setInterval(()=>{
        getDateTime();
    },1000);
    return(
         <h2 className="date-time">{DateTime}</h2>
    )
}