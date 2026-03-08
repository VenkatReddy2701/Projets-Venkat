import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white py-5">
      <div className="container">
        <div className="row text-center text-md-start">
          
          {/* Brand & Social */}
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <h4 className="mb-3">Anime World</h4>
            <div className="d-flex justify-content-center justify-content-md-start">
              <button className="btn btn-outline-light me-2 fs-4">
                <i className="bi bi-facebook"></i>
              </button>
              <button className="btn btn-outline-light me-2 fs-4">
                <i className="bi bi-instagram"></i>
              </button>
              <button className="btn btn-outline-light fs-4">
                <i className="bi bi-twitter-x"></i>
              </button>
            </div>
          </div>

          {/* Talent Section */}
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <h4 className="mb-3">Find Talent</h4>
            <ul className="list-unstyled">
              <li><NavLink className="nav-link text-white" to="#">Graphic Designer</NavLink></li>
              <li><NavLink className="nav-link text-white" to="#">Photographer</NavLink></li>
              <li><NavLink className="nav-link text-white" to="#">Video Editors</NavLink></li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="col-12 col-md-4">
            <h4 className="mb-3">Back</h4>
            <ul className="list-unstyled">
              <li><NavLink className="nav-link text-white" to="/about">About</NavLink></li>
              <li><NavLink className="nav-link text-white" to="/api">API</NavLink></li>
              <li><NavLink className="nav-link text-white" to="/contact">Contact</NavLink></li>
            </ul>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
