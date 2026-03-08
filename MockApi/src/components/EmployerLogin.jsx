import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const EmployerLogin = ({ setIsEmployerLoggedIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const isEmployerLoggedIn = localStorage.getItem('isEmployerLoggedIn') === 'true';
    if (isEmployerLoggedIn) navigate('/employee');
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem('isEmployerLoggedIn', 'true');
      setIsEmployerLoggedIn(true);
      navigate('/employee');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center">Employer Login</h2>
      <form onSubmit={handleLogin} className="mx-auto" style={{ maxWidth: '400px' }}>
        <div className="mb-3">
          <label>Email:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label>Password:</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
       <NavLink className='nav-link' to='/employee'> <button type="submit" className="btn btn-primary w-100">
          Login
        </button></NavLink>
        <p className='text-center my-3'>Create Your Account?<span><NavLink  to='/employerRegister'>Register</NavLink></span></p>
      </form>
      
    </div>
  );
};

export default EmployerLogin;
