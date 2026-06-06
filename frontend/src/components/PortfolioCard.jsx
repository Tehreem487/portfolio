function PortfolioCard({ portfolio }) {
  return (
    <div className="card">
      <img src={portfolio.image} alt="profile" />

      <div className="card-content">
        <h2>{portfolio.name}</h2>

        <h4>{portfolio.title}</h4>

        <p>{portfolio.bio}</p>

        <div className="skills">
          {portfolio.skills}
        </div>

        <div className="socials">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

export default PortfolioCard;