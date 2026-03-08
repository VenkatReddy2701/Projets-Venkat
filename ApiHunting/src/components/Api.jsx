import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { fetchAnimes } from '../data/api';
import data from '../data/data';

const Api = () => {
  const [animedata, setAnimedata] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getAnime = async () => {
      try {
        const data = await fetchAnimes();
        if (data && Array.isArray(data)) {
          setAnimedata(data);
        } else {
          console.error('Invalid response:', data);
          setAnimedata([]);
        }
      } catch (error) {
        console.error('API fetch failed:', error);
        setAnimedata([]);
      } finally {
        setIsLoading(false);
      }
    };
    getAnime();
  }, []);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isLoading && animedata.length === 0) {
    return (
     <div className="container">
      <div className="row">
        {
          data.map((ele)=>{
            const{_id,title,image}=ele;
            return(
              <div className="col-12 col-sm-12 col-md-4 col-lg-4" key={_id}>

                <div className="card my-2">
                <img src={image} alt="no image"  id='card-img'/>
                <div className="card-body">
                  <h5>{title}</h5>
                </div>
                </div>
              </div>
            )
          })
        }
      </div>
     </div>
    );

  }

  return (
    <div className="container my-4">
      <div className="row g-4">
        {animedata.map((ele) => {
          const { _id, image, episodes, title } = ele;
          return (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={_id}>
              <NavLink
                to={`/api/animedetails/${_id}`}
                state={{ anime: ele }}
                className="text-decoration-none text-dark"
              >
                <div className="card h-100 shadow-sm anime-card-hover">
                  <img
                    src={image}
                    alt={title}
                    className="card-img-top"
                    onError={(e) => (e.target.src = "/fallback-anime.jpg")}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">{episodes} episodes</p>
                  </div>
                </div>
              </NavLink>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Api;
