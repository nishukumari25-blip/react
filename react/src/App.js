import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Page from "./components/Page";

function App() {
  return (
    <ThemeProvider>
      <Header />
      <Page />
    </ThemeProvider>
  );
}

export default App;