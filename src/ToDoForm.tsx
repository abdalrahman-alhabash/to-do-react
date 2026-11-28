import { useState } from "react"
import './ToDoForm.css'
interface ToDoFormProps {
    addTask : (taskText :string) => void;
}
const ToDoForm = ({addTask} : ToDoFormProps) => {
    const [input , setInput] = useState('');
    const handeldSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!input.trim()) return;
        addTask(input);
        setInput('');
    }
    return(
        <div>
        <form  onSubmit={handeldSubmit}>
            <div className="to-do-form">
                <input required type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add Task" />
                <button type="submit">Add Task</button>
            </div>
        </form>
        </div>
        
    )
}

export default ToDoForm 