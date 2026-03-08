// import React, { useState, useEffect } from 'react';
// import { fallbackData } from '../data/fallbackData'; // 🛜 fallback

// const Card = () => {
//   const [internships, setInternships] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [usingFallback, setUsingFallback] = useState(false); // 🚨

//   useEffect(() => {
//     const fetchInternships = async () => {
//       try {
//         const response = await fetch('https://internships-api.p.rapidapi.com/active-jb-7d', {
//           method: 'GET',
//           headers: {
//             'X-RapidAPI-Key': 'e4c73d7fcdmshaa5f8a1f4e9a269p122949jsncb7968955e4b',
//             'X-RapidAPI-Host': 'internships-api.p.rapidapi.com'
//           }
//         });

//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }

//         const data = await response.json();

//         if (data.jobs && data.jobs.length > 0) {
//           const filteredData = data.jobs.map((job) => ({
//             id: job.id,
//             title: job.title,
//             organization: job.organization,
//             organization_url: job.organization_url
//           }));
//           setInternships(filteredData);
//         } else {
//           // 👇 API returned empty jobs
//           setInternships(fallbackData.jobs);
//           setUsingFallback(true);
//         }
//       } catch (err) {
//         setError(err.message);
//         // 👇 If API fails completely
//         setInternships(fallbackData.jobs);
//         setUsingFallback(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchInternships();
//   }, []);

//   if (loading) return <p>Loading internships...</p>;

//   return (
//     <div className="container my-5">
//       <h1 className="text-center mb-4">Internships</h1>
      
//       {usingFallback && (
//         <div className="alert alert-warning text-center" role="alert">
//           Using fallback data (API unreachable)
//         </div>
//       )}

//       {error && <p className="text-danger text-center">Error: {error}</p>}

//       <ul className="list-group">
//         {internships.map((internship) => (
//           <li key={internship.id} className="list-group-item">
//             <h5>{internship.title}</h5>
//             <p>{internship.organization}</p>
//             <a href={internship.organization_url} target="_blank" rel="noopener noreferrer">
//               Visit Organization
//             </a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Card;
