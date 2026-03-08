import React, { useState } from 'react';

const CreateJob = () => {
  const [formData, setFormData] = useState({
    title: '',
    companyname: '',
    companylogo: '',
    description: '',
    dateOfPost: '',
    experience: '',
    location: '',
    salary: '',
    rating: '',
    skills: '',
    IndustryType: '',
    Department: '',
    EmploymentType: '',
    RoleCategory: '',
    Aboutcompany: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const skillsArray = formData.skills.split(',').map((skill) => skill.trim());

    const newJobData = {
      ...formData,
      skills: skillsArray,
      rating: parseFloat(formData.rating),
    };
    console.log(newJobData)
    try {
      const response = await fetch('http://localhost:3000/jobcardData', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body:await JSON.stringify(newJobData),
      });

      if (response.ok) {
        alert('Job listing created successfully!');
        setFormData({
          title: '',
          companyname: '',
          companylogo: '',
          description: '',
          dateOfPost: '',
          experience: '',
          location: '',
          salary: '',
          rating: '',
          skills: '',
          IndustryType: '',
          Department: '',
          EmploymentType: '',
          RoleCategory: '',
          Aboutcompany: '',
        });
      } else {
        alert('Failed to create job listing');
      }
    } catch (error) {
      console.error('Error submitting job:', error);
      alert('An error occurred while submitting the job listing.');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Create Job Listing</h1>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12 col-md-9 col-lg-9">
          <form onSubmit={handleSubmit}>
            {[
              ['title', 'Job Title'],
              ['companyname', 'Company Name'],
              ['companylogo', 'Company Logo URL'],
              ['description', 'Job Description', true],
              ['dateOfPost', 'Date of Post', false, 'date'],
              ['experience', 'Experience'],
              ['location', 'Location'],
              ['salary', 'Salary'],
              ['rating', 'Rating', false, 'number'],
              ['skills', 'Skills (comma separated)'],
              ['IndustryType', 'Industry Type'],
              ['Department', 'Department'],
              ['EmploymentType', 'Employment Type'],
              ['RoleCategory', 'Role Category'],
              ['Aboutcompany', 'About the Company', true],
            ].map(([name, label, isTextarea, type = 'text']) => (
              <div className="mb-3" key={name}>
                <label htmlFor={name} className="form-label">{label}</label>
                {isTextarea ? (
                  <textarea
                    id={name}
                    name={name}
                    className="form-control"
                    rows="3"
                    value={formData[name]}
                    onChange={handleChange}
                    required
                  />
                ) : (
                  <input
                    type={type}
                    id={name}
                    name={name}
                    className="form-control"
                    value={formData[name]}
                    onChange={handleChange}
                    required
                    step={name === 'rating' ? '0.1' : undefined}
                    min={name === 'rating' ? '0' : undefined}
                    max={name === 'rating' ? '5' : undefined}
                  />
                )}
              </div>
            ))}
            <div className="text-center">
              <button type="submit" className="btn btn-primary">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateJob;
