import { useEffect, useState } from 'react'
import './App.css'
import ToDoForm from './ToDoForm';
import ToDoItem from './ToDoItem';

export interface todo{
    id: number;
    text: string;
    completed:boolean;
  }

  export type FilterType = 'all' | 'active' | 'completed';

  export type themeType = 'dark' | 'light';

function App() {
  const[todos , setToDos] = useState<todo[]>(()=>{
    const savedToDos = localStorage.getItem("todos");
    return savedToDos ? JSON.parse(savedToDos) : [];
  });

  const [filter , setFilter] = useState<FilterType>('all');

  const [theme, setTheme] = useState<themeType>(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

    const prefersDark =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem("todos" , JSON.stringify(todos));
    console.log(todos);
  } , [todos]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const addTask = (taskText : string) => {
  setToDos((prevToDos) => [
    ...prevToDos,
    { id: Date.now(), text: taskText, completed: false }
  ]);
};

  const deleteTask = (id : number) => {
    setToDos((item) => (
      item.filter((task) => task.id !== id)
    ))
  }

  const clearAll = () => {
    setToDos([]);
  } 

  

  const toggleComplete = (id: number) => {
  setToDos((prevToDos) =>
    prevToDos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
};

  const editTask = (id : number , newText : string) => {
    setToDos((prevtodos) => (
      prevtodos.map((todo) => (
        todo.id === id ? {...todo , text : newText} : todo
      ))
    ))
  }

  const filterdTodos  = todos.filter((todo) => {
    if(filter === 'active') return !todo.completed;
    if(filter === 'completed') return todo.completed;
    return true
});


const count = todos.filter((todo) => !todo.completed).length;

  return (
   <div className="app-wrapper" data-theme={theme}>
    <div className="app-container">
        <div className="app-header">
          <h2>My To-Do</h2>
          <button onClick={toggleTheme} className="theme-btn">
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
    <ToDoForm addTask={addTask} />
    <ToDoItem
     todos={filterdTodos}
       deleteTask={deleteTask}
        clearAll={clearAll}
         toggleComplete={toggleComplete}
           editTask={editTask}
            filter={filter}
             setFilter={setFilter}
              count={count}/>
              </div>
   </div>
  )
}

export default App
