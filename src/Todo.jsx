import { useEffect, useState } from "react"
import "./Todo.css"
import { MdCheck, MdDeleteForever } from "react-icons/md";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";

const todosKey = "reactTodo";

export const Todo = () => {

    const [task, setTask] = useState(() =>{
        const rawTodo = localStorage.getItem(todosKey);
        if(!rawTodo) return[];
        return JSON.parse(rawTodo);
    }
    );

    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue
        if (!content) {
            return
        }
        // if (task.includes(inputValue)) {
        //     return
        // }
        const ifTodoContentMatched = task.find((curTask) => curTask.content == content)
        if (ifTodoContentMatched) {
            return
        }
        setTask((prev) => [...prev, { id, content, checked }]);
    }

    localStorage.setItem("reactTodo",JSON.stringify(task));

    const handleDeleteTodo = (value) => {
        const updatedTask = task.filter((curTask) => curTask.content != value)
        setTask(updatedTask);
    }

    const handleClearTodoData = () => {
        setTask([]);
    }

    const handleCheckedTodo = (value) =>{
        const updatedTask = task.map((curTask) =>{
            if(curTask.content == value){
                return {...curTask,checked:!curTask.checked}
            }else{
                return curTask
            }
        })
        setTask(updatedTask)
    }

    return (
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>
                <TodoDate />
            </header>
            <TodoForm onAddTodo={handleFormSubmit} />
            <section className="myUnOrdList">
                <ul>
                    {
                        task.map((curTask) => {
                            return (
                                <TodoList 
                                    key={curTask.id} 
                                    data={curTask.content} 
                                    checked = {curTask.checked}
                                    onHandleDeleteTodo={handleDeleteTodo} 
                                    onHandleCheckedTodo ={handleCheckedTodo}/>
                            )
                        })
                    }
                </ul>
            </section>
            <section>
                <button className="clear-btn" onClick={handleClearTodoData}>Clear all</button>
            </section>
        </section>
    )
}