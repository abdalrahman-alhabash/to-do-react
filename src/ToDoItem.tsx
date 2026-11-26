import React, { useState } from 'react';
import './ToDoItem.css'
import type { todo , FilterType } from './App';
interface ToDoItemProps{
    todos:todo[];
    deleteTask: (id:number) => void;
    clearAll: () => void;
    toggleComplete: (id:number) => void;
    editTask:(id:number , newText:string) => void;
    filter: FilterType;
    setFilter : React.Dispatch<React.SetStateAction<FilterType>>;
    count:number;
}
const ToDoItem = ({todos , deleteTask , clearAll , toggleComplete , editTask , filter , setFilter , count} : ToDoItemProps) => {

    const [editingId , setEditingId] = useState<number | null>(null);
    const [editText , setEditText] = useState('');

    const startEdit = (todo : todo) => {
        setEditingId(todo.id);
        setEditText(todo.text);
    }

    const handleSave = (id: number) => {
        if(!editText.trim()) return;
        editTask(id , editText);
        setEditingId(null);
        setEditText('')
    }

    return(
        <div className="tasks">
            <span className='tasks-count'>Task active Count : {count} </span>
            <div className="filter-container">
        <label htmlFor="filter-select">Filter: </label>
        <select
          id="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value as FilterType)}
          className="filter-dropdown"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>
            {todos.map((todo) => (
                <div className='task'  key={todo.id}>
                    {editingId === todo.id ? (
                        <>
                        <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSave(todo.id)} autoFocus/>
                        <button onClick={() => handleSave(todo.id)}>Save</button>
                        <button onClick={() => setEditingId(null)}>Cancel</button>
                        </>
                    ) : (
                        <>
                    <span onClick={() => toggleComplete(todo.id)} 
                        style={{textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer'}}>
                            {todo.text}
                            </span>
                    <button onClick={() => startEdit(todo)}>Edit</button>
                    <button onClick={() => deleteTask(todo.id)}>Delete</button>
                    </>
                    )}
                </div>
            ))}
            {todos.length > 0 && (
            <button className='clear-tasks' onClick={clearAll}>Clear All</button>
            )}
        </div>
    )
}
export default ToDoItem;