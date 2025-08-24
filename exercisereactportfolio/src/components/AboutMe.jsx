import React from "react";

const AboutMe = () => {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg fixed-top" id="myNavbar">
        <div className="container">
          <a className="navbar-brand" href="#">Nadine Reyes Santillan</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#portfolio">Portfolio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ABOUT ME SECTION */}
      <section id="about" className="about-section bg-white">
        <div className="container">
          <div className="row align-items-center">
            {/* Profile Image */}
            <div className="col-md-5 text-center mb-4 mb-md-0">
              <img
                src="images/WOW.png"
                alt="Profile"
                className="img-fluid rounded-circle shadow about-image"
              />
            </div>

            {/* Bio */}
            <div className="col-md-7">
              <h2 className="about-title">Hello, I'm Nadine! 🌸</h2>
              <p className="about-text">
                I'm an Entertainment and Multimedia Computing student and cosplayer who loves combining creativity and technology.  
                My work ranges from 2D animation projects and UI design to character development and digital arts.  
                I enjoy crafting visually stunning experiences, experimenting with styles, and bringing unique ideas to life.
              </p>
              <p className="about-text">
                Outside of my creative projects, I enjoy cosplaying and collaborating with fellow artists.
                Scroll down to check out my favorite works and ongoing projects! 🎨✨
              </p>
              <a href="#portfolio" className="btn btn-pink mt-3">View My Work</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutMe;
