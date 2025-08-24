import React, { useState } from "react";

const Projects = () => {
  const [bgImage, setBgImage] = useState("");

  const changeBackground = (image) => {
    setBgImage(image);
  };

  return (
    <section
      id="portfolio"
      className={`portfolio-section bg-light ${bgImage ? "bg-image" : ""}`}
      style={{ backgroundImage: bgImage ? `url(${bgImage})` : "none" }}
    >
      <div className="container">
        <h2 className="text-center mb-5">My Projects</h2>
        <div className="row g-4">
          {/* Project 1 */}
          <div className="col-md-4">
            <div className="card project-card">
              <img src="images/prin.png" className="card-img-top" alt="Project 1" />
              <div className="card-body">
                <h5
                  className="card-title project-title"
                  onClick={() => changeBackground("images/wow.jpg")}
                >
                  Blue Pen
                </h5>
                <p className="card-text">
                  The character from my game pitch for the course Principles of 2D Animation
                </p>
                <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modal1">
                  More Details
                </button>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-md-4">
            <div className="card project-card">
              <img src="images/snip.png" className="card-img-top" alt="Project 2" />
              <div className="card-body">
                <h5
                  className="card-title project-title"
                  onClick={() => changeBackground("images/bg.png")}
                >
                  SnipFit
                </h5>
                <p className="card-text">Logo for the course UI Design</p>
                <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modal2">
                  More Details
                </button>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-md-4">
            <div className="card project-card">
              <img src="images/oran.jpg" className="card-img-top" alt="Project 3" />
              <div className="card-body">
                <h5
                  className="card-title project-title"
                  onClick={() => changeBackground("images/ti.png")}
                >
                  Ouran High School Host Club CG
                </h5>
                <p className="card-text">Cosplay Group of Ouran High School Host Club</p>
                <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modal3">
                  More Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === MODALS === */}
      <div className="modal fade" id="modal1" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Blue Pen Assets</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="row g-3 mb-3">
                <div className="col-md-4"><img src="images/Idle anime.gif" className="img-fluid rounded" alt="" /></div>
                <div className="col-md-4"><img src="images/Running ket GIF.gif" className="img-fluid rounded" alt="" /></div>
                <div className="col-md-4"><img src="images/walk ket.gif" className="img-fluid rounded" alt="" /></div>
              </div>
              <p>
                Blue Pen creates worlds using different art mediums just so she could reach the person who matters most to her. Her mother. She is the main character for the game pitch I made for the course Principles of 2D Animation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="modal2" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">SnipFit Logo Variations</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="row g-3 mb-3">
                <div className="col-md-4"><img src="images/1.png" className="img-fluid rounded" alt="" /></div>
                <div className="col-md-4"><img src="images/2.png" className="img-fluid rounded" alt="" /></div>
                <div className="col-md-4"><img src="images/3.png" className="img-fluid rounded" alt="" /></div>
              </div>
              <p>
                SnipFit is a user-friendly application that empowers beginner to intermediate sewists to create custom sewing patterns with ease. By simply selecting a garment type and entering their measurements, users can generate personalized, ready-to-use patterns without the need for advanced drafting skills.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="modal3" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">OHSHC CG Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="row g-3 mb-3">
                <div className="col-md-4"><img src="images/me1.jpg" className="img-fluid rounded" alt="" /></div>
                <div className="col-md-4"><img src="images/me.jpg" className="img-fluid rounded" alt="" /></div>
                <div className="col-md-4"><img src="images/me3.png" className="img-fluid rounded" alt="" /></div>
              </div>
              <p>
                This cosplay shoot was organized by Imeji, featuring our group at The Pink Pâtisserie, located in Tambo, Lipa City. For this event, I cosplayed as Nekozawa, a supporting character from the anime Ouran High School Host Club.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
