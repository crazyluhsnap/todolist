import React from 'react'
import TodoItem from "../MyComponents/TodoItem";

const Todos = (props) => {
  let myStyle ={
    minHeight: "70vh"
  }
  return (
    <div className="container my-3" style={myStyle}>
      <h3 className="my-3">Todos List</h3>
      {props.todos.length===0? "No to-do to display":
      props.todos.map((todos)=>{
        return (<TodoItem todo={todos} key={todos.sno} onDelete={props.onDelete}/>)

      }) }
    </div>
  )
}

export default Todos
