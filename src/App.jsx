import AddComponent from "./components/AddComponent";
import "./App.css";

function App() {
    return (
        <div className="App">
            <AddComponent firstNumber={5} secondNumber={10} />
        </div>
    );
}

export default App;