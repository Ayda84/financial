import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { TransactionsProvider } from "./Components/TransactionsContext";
import HomePage from "./Components/HomePage";
import ShowAll from "./Components/ShowAll";

export default function App() {
  return (
    <div className="w-full min-h-screen">
      <TransactionsProvider>
        <Router basename="/financial/">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/transactions" element={<ShowAll />} />
          </Routes>
        </Router>
      </TransactionsProvider>
    </div>
  );
}