import React from "react";
import BackToTop from "../common/BackToTop";
import Header from "../common/Header.jsx";
import Teamhome from "/src/components/common/teamhome";
import Teamreste from "/src/components/common/teamreste";
import Footer from "/src/components/common/footer";

function Team() {
  return (
    <>
      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <div className="container-fluid hero-header bg-dark text-white">
        <div className="container py-5">
          <div className="row min-vh-100 align-items-center">
            <div className="container text-center">
              <h1 className="display-2 fw-bold mb-4">Our Team</h1>

              <div className="d-flex justify-content-center gap-3 text-uppercase fw-semibold">
                <span className="text-warning">Home</span>
                <span>/</span>
                <span className="text-warning">Explore</span>
                <span>/</span>
                <span className="text-white">Team</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <br />
      <br />
      <br />

      <Teamhome />
      <Teamreste />

      <BackToTop />
      <Footer />
    </>
  );
}

export default Team;
