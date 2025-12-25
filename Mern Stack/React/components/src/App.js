import "./App.css";
import UserProfile from "./components/UserProfile";
function App(props) {
  return (
    <div>
      <h1>Main App</h1>
      <UserProfile name="Rahul" locn="Main" />
      <UserProfile name="Antony" locn="Sub" />
    </div>
  );
}

export default App;
