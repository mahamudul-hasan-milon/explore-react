import "./App.css";
import Counter from "./Counter";
import Team from "./Team";
import Users from "./Users";

function App() {
  function handleClick() {
    alert("button clicked");
  }

  const handleClick2 = () => {
    alert("Button 2 Clicked");
  };

  const addToFive = (num) => {
    alert(num + 5);
  };

  return (
    <>
      <h2>React Core Concepts 2</h2>

      <Users></Users>
      <Team></Team>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click 2</button>
      <button
        onClick={() => {
          alert("Third Clicked");
        }}
      >
        Third
      </button>
      {/* Vejailla */}
      <button onClick={() => addToFive(3)}>Four</button>
    </>
  );
}

export default App;
