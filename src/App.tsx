import { useEffect, useState } from "react";
import DefaultButton from "./components/DefaultButton";
import "./styles/global.css";

function App() {


  const [task, setTask] = useState("")

  const LocalTask = () => {
    const localTasks = localStorage.getItem("tasks")
    if(!localTasks) return []
    return JSON.parse(localTasks)
  }
  const [allTask, setAllTask] = useState<string[]>(LocalTask())
  

  function HandleClick(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.preventDefault();
    setAllTask(prev => {
      return [...prev, task]
    })
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(allTask))
  },[allTask])


  return (
    <>
      <div className="container">
        <div className="content">
          <h1>To do list</h1>
          <div className="insertTask">
            <input 
            type="text" 
            placeholder="Add your task :)"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            />
            <DefaultButton action={HandleClick}>+</DefaultButton>
            <div className="containerTasks">
              <ol className="tasksList">
                {
                  allTask.map((e) => (
                    <li>{e}</li>
                  ))                 
                }
              </ol>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
