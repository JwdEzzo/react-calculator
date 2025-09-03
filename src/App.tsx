import "./App.css";
import Numbers from "./app/Numbers";
import { ThemeProvider } from "./components/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <div>
        <Numbers />
      </div>
    </ThemeProvider>
  );
}

export default App;
