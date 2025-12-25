import React from "react";
import { useState } from "react";
const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, name: "React Tutorial" },
    { id: 2, name: "Javascript Tutorial" },
  ]);
  console.log(tasks);
  return (
    <div>
      <h2>Tasks List</h2>
      <ul>
        {tasks.map((task) => {
          return (
            <li key={task.id}>
              {task.id}-{task.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Tasks;
