import "./Todo.css"

export const Todo = () =>{
    return(
    <section className="todo-container">
        <header>
            <h1>Todo List</h1>
        </header>
        <section className="form">
            <form>
                <div>
                    <input 
                        type="text" 
                        className="todo-input" 
                        autoComplete="off"/>
                </div>
                <div>
                    <button className="todo-btn">
                        Add Task
                    </button>
                </div>
            </form>
        </section>
    </section>
    )
}