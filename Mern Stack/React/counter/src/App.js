import { useState } from "react";
import Tasks from "./Tasks";
import Counter from "./Counter";
function App() {
  const [task, setTasks] = useState([
    { id: 1, name: "React Tutorial" },
    { id: 2, name: "Javascript Tutorial" },
  ]);
  return (
    <div className="App">
      <Counter />
      <Tasks />
    </div>
  );
}

export default App;
