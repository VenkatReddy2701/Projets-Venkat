import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

const EmployeeProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const employerFromState = location.state || JSON.parse(localStorage.getItem('employerData'));

  const [employer, setEmployer] = useState(employerFromState);
  const [editMode, setEditMode] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployer(prev => ({ ...prev, [name]: value }));
  };

  const handleEditToggle = () => {
    setEditMode(true);
  };

  const handleSave = async () => {
    console.log("Saving employer with ID:", employer?.id);

    if (!employer?.id) {
      alert("Missing employer ID. Cannot save.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/employers/${employer.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(employer)
      });

      if (!response.ok) throw new Error('Update failed');

      localStorage.setItem('employerData', JSON.stringify(employer));
      setEditMode(false);
      alert('Profile updated successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to update employer');
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this profile?");
    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:3000/employers/${employer.id}`, {
        method: 'DELETE'
      });

      localStorage.removeItem('employerData');
      setEmployer(null);
      setDeleted(true);
    } catch (err) {
      console.error(err);
      alert('Failed to delete profile');
    }
  };

  const handleBack = () => {
    navigate('/employee');
  };

  if (deleted || !employer) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">Profile has been deleted.</div>
        <div className="text-center">
          <NavLink className="nav-link" to="/employerRegister">
            <button className="btn btn-secondary">Back to Register</button>
          </NavLink>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h2>Employer Profile</h2>
        <div className="mb-2">
          <b>Name:</b>{' '}
          {editMode ? (
            <input className="form-control" name="Name" value={employer.Name} onChange={handleChange} />
          ) : (
            employer.Name
          )}
        </div>

        <div className="mb-2">
          <b>Employer ID:</b>{' '}
          {editMode ? (
            <input className="form-control" name="EmployerId" value={employer.EmployerId} onChange={handleChange} />
          ) : (
            employer.EmployerId
          )}
        </div>

        <div className="mb-2">
          <b>Company:</b>{' '}
          {editMode ? (
            <input className="form-control" name="Company" value={employer.Company} onChange={handleChange} />
          ) : (
            employer.Company
          )}
        </div>

        <div className="mb-2">
          <b>Role:</b>{' '}
          {editMode ? (
            <input className="form-control" name="Role" value={employer.Role} onChange={handleChange} />
          ) : (
            employer.Role
          )}
        </div>

        <div className="d-flex gap-2 mt-4">
          {!editMode ? (
            <button className="btn btn-primary" onClick={handleEditToggle}>Edit</button>
          ) : (
            <button className="btn btn-success" onClick={handleSave}>Save</button>
          )}
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          <button className="btn btn-secondary" onClick={handleBack}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
