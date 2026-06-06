import { useEffect, useState } from "react";

import PortfolioCard from "../components/PortfolioCard";

function PortfolioView() {
  const [portfolios, setPortfolios] = useState([]);

  useEffect(() => {
    const savedPortfolios =
      JSON.parse(localStorage.getItem("portfolios")) || [];

    setPortfolios(savedPortfolios);
  }, []);

  return (
    <div className="portfolio-grid">
      {portfolios.map((portfolio, index) => (
        <PortfolioCard
          key={index}
          portfolio={portfolio}
        />
      ))}
    </div>
  );
}

export default PortfolioView;