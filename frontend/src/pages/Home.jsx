import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>
          Build Stunning Developer Portfolios
        </h1>

        <p>
          Create beautiful and professional portfolios
          with modern UI designs and showcase your skills.
        </p>

        <Link to="/create">
          <button>Create Portfolio</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;