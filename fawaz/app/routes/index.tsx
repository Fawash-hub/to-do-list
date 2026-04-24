import { Link } from "react-router";

function App() {
  return (
    <div className="App">
      <h1>Hello World!</h1>
      <p>
        <Link to="/counter">Go to counter</Link>
      </p>
    </div>
  );
}

export default App;