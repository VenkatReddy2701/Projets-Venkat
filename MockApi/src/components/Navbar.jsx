import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = ({ setIsLoggedIn, setIsEmployerLoggedIn }) => {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const isEmployerLoggedIn = localStorage.getItem('isEmployerLoggedIn') === 'true';

  const handleUserAction = () => {
    if (isLoggedIn) {
      localStorage.removeItem('isLoggedIn');
      setIsLoggedIn(false);
      navigate('/home');
    } else {
      navigate('/login');
    }
  };

  const handleEmployerAction = () => {
    if (isEmployerLoggedIn) {
      localStorage.removeItem('isEmployerLoggedIn');
      setIsEmployerLoggedIn(true);
      navigate('/employee');
    } else {
      navigate('/employerlogin');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/home">
          <h1>Mock_API</h1>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/findjob">Find Job</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>
          </ul>

          <ul className="navbar-nav">
            <li className="nav-item mx-2">
              <button className="btn btn-warning" onClick={handleEmployerAction} >Employer
                {isEmployerLoggedIn}
              </button>
            </li>
            <li className="nav-item">
              <button className="btn btn-success" onClick={handleUserAction}>
                {isLoggedIn ? 'Logout' : 'Login'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
