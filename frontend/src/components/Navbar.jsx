import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Portfolio Builder</h2>

      <div className="nav-links">
        <Link to="/">Home</Link> |
        <Link to="/create">Create</Link> |
        <Link to="/portfolio">Portfolios</Link> |
      </div>
    </nav>
  );
}

export default Navbar;