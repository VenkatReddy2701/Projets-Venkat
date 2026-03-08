import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EmployerRegister = () => {
  const [formData, setFormData] = useState({
    Name: '',
    EmployerId: '',
    Company: '',
    Role: '',
    Password: '',
    RePassword: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePostEmployer = async (e) => {
    e.preventDefault();

    if (
      !formData.Name ||
      !formData.EmployerId ||
      !formData.Company ||
      !formData.Role ||
      !formData.Password ||
      !formData.RePassword
    ) {
      alert('Please fill in all fields');
      return;
    }

    if (formData.Password !== formData.RePassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/employers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to register employer');

      const data = await response.json(); // This includes the generated "id"
      console.log('Employer registered:', data);

      localStorage.setItem('employerData', JSON.stringify(data));
      navigate('/employerlogin', { state: data }); // You can also route directly to EmployeeProfile if needed
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <form onSubmit={handlePostEmployer}>
      <div className="card shadow my-5 mx-auto text-center col-sm-4 p-4">
        <h2 className="mb-3">Employer Registration</h2>

        <input
          className="form-control p-2 mb-3"
          type="text"
          name="Name"
          placeholder="Name"
          value={formData.Name}
          onChange={handleChange}
        />
        <input
          className="form-control p-2 mb-3"
          type="text"
          name="EmployerId"
          placeholder="Employer ID"
          value={formData.EmployerId}
          onChange={handleChange}
        />
        <input
          className="form-control p-2 mb-3"
          type="text"
          name="Company"
          placeholder="Company"
          value={formData.Company}
          onChange={handleChange}
        />
        <input
          className="form-control p-2 mb-3"
          type="text"
          name="Role"
          placeholder="Role"
          value={formData.Role}
          onChange={handleChange}
        />
        <input
          className="form-control p-2 mb-3"
          type="password"
          name="Password"
          placeholder="Password"
          value={formData.Password}
          onChange={handleChange}
        />
        <input
          className="form-control p-2 mb-3"
          type="password"
          name="RePassword"
          placeholder="Re-Enter Password"
          value={formData.RePassword}
          onChange={handleChange}
        />

        <button type="submit" className="btn btn-primary">Register</button>
      </div>
    </form>
  );
};

export default EmployerRegister;
