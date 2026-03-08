import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const JobCardDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null);

  const fetchJob = async () => {
    try {
      const response = await fetch('/db.json');
      const data = await response.json();
      if (Array.isArray(data.jobcardData)) {
        setJob(data.jobcardData[parseInt(id)]);
      } else {
        throw new Error('Invalid job data');
      }
    } catch (err) {
      setError('Failed to load job details.');
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);

  if (error) return <div>{error}</div>;
  if (!job) return <div>Loading job details...</div>;

  return (
    <div className='container details p-5'>
      <div className='card p-5'>
        <div className='d-flex justify-content-between'>
          <h2>{job.title}</h2>
          <img src={job.imgurl} alt={job.title} className='findjob-img' />
        </div>
        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
        <p><strong>Type:</strong> {job.type}</p>
        <p><strong>Employment:</strong> {job.employmentType}</p>
        <p><strong>Rating:</strong> ⭐{job.cgiRating}</p>
        <p><strong>Description:</strong> {job.description}</p>
        <p><strong>Posted:</strong> {job.Days}</p>
        <Link to="/findjob" className='btn btn-primary mb-4 col-sm-3'>← Back to Jobs</Link>
      </div>
    </div>
  );
};

export default JobCardDetails;

