import { useState } from "react";

function CreatePortfolio() {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    bio: "",
    skills: "",
    image: "",
    github: "",
    linkedin: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const oldPortfolios =
      JSON.parse(localStorage.getItem("portfolios")) || [];

    const updatedPortfolios = [
      ...oldPortfolios,
      formData,
    ];

    localStorage.setItem(
      "portfolios",
      JSON.stringify(updatedPortfolios)
    );

    alert("Portfolio Created Successfully");

    setFormData({
      name: "",
      title: "",
      bio: "",
      skills: "",
      image: "",
      github: "",
      linkedin: "",
    });
  };

  return (
    <div className="form-container">
      <form
        className="portfolio-form"
        onSubmit={handleSubmit}
      >
        <h2>Create Portfolio</h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Frontend Developer"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="bio"
          placeholder="Write your bio"
          value={formData.bio}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="skills"
          placeholder="React, Node, MongoDB"
          value={formData.skills}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="github"
          placeholder="GitHub Link"
          value={formData.github}
          onChange={handleChange}
        />

        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn Link"
          value={formData.linkedin}
          onChange={handleChange}
        />

        <button type="submit">
          Create Portfolio
        </button>
      </form>
    </div>
  );
}

export default CreatePortfolio;