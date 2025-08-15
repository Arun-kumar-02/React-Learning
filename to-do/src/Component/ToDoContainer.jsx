import React from "react"
import ToDoContainer from ""
const tite = () =>{
    return {fontSize : "20px"}
}
function ToDoContainer(){

    return (
        <>
        <h1 style={title}>To Do App</h1>
        <div className="inputContainer">
            <input type="text" placeholder="Enter Task here" name="task" className="task"/>
            <button className="addButton">Add</button>
        </div>
        <div className="taskContainer">

        </div>
        </>
    )
}

export default ToDoContainer