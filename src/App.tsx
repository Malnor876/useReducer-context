import "./App.css";
import { Todos } from "./Todos";

function App() {
  return (
    <>
      {/* <Todos /> */}
      {Array.from({ length: 5 }, (_, i) => i + 1).map((item, index) => (
        <Todos key={index} />
      ))}
    </>
  );
}

export default App;
