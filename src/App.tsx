import { useEffect, useRef, useState } from "react";
import DefaultButton from "./components/DefaultButton";
import ClearValue from "./utils/ClearValue";

import "./styles/global.css";

function App() {
  const LocalTask = () => {
    const localTasks = localStorage.getItem("tasks");
    if (!localTasks) return [];
    return JSON.parse(localTasks);
  };

  const [task, setTask] = useState("");
  const [allTask, setAllTask] = useState<string[]>(LocalTask());
  const inputRef = useRef<HTMLInputElement>(null);

  function HandleClick(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.preventDefault();
    if (!inputRef.current) return;

    const newValue = ClearValue(task);
    if (!newValue) {
      inputRef.current.placeholder = "Task inválida!";
      return setTask("");
    }

    setAllTask((prev) => [...prev, newValue]);

    setTask("");
    inputRef.current.focus();
  }

  function clearTask(liTask: string) {
    setAllTask(allTask.filter((t) => t !== liTask));
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(allTask));
  }, [allTask]);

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
              ref={inputRef}
              onChange={(e) => setTask(e.target.value)}
            />
            <DefaultButton action={HandleClick}>+</DefaultButton>
          </div>
          <div className="containerTasks">
            <ol className="tasksList">
              {allTask.map((liTask) => (
                <li>
                  {liTask}
                  <DefaultButton action={() => clearTask(liTask)}>
                    X
                  </DefaultButton>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
