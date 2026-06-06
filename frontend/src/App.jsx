import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CreatePortfolio from "./pages/CreatePortfolio";
import PortfolioView from "./pages/PortfolioView";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePortfolio />} />
        <Route path="/portfolio" element={<PortfolioView />} />
      </Routes>
    </div>
  );
}

export default App;