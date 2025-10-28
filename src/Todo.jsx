import { useEffect, useState } from "react"
import "./Todo.css"
import { MdCheck, MdDeleteForever } from "react-icons/md";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";

export const Todo = () => {

    const [task, setTask] = useState([]);
    const [dateTime, setDateTime] = useState();


    const handleFormSubmit = (inputValue) => {
        if (!inputValue) {
            return
        }
        if (task.includes(inputValue)) {
            return
        }
        setTask((prev) => [...prev, inputValue]);
    }

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const formattedDate = now.toLocaleDateString();
            const formattedTime = now.toLocaleTimeString();
            setDateTime(`${formattedDate} - ${formattedTime}`);
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    const handleDeleteTodo = (value) => {
        const updatedTask = task.filter((curTask) => curTask != value)
        setTask(updatedTask);
    }

    const handleClearTodoData = () => {
        setTask([]);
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
                        task.map((curTask, index) => {
                            return (
                                <TodoList key={index} data={curTask} onHandleDeleteTodo={handleDeleteTodo} />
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