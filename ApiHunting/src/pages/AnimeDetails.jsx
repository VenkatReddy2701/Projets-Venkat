import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const AnimeDetails = () => {
  const location = useLocation();
  

  const anime = location.state?.anime;

  if (!anime) return <h1>Anime not found</h1>;

  return (
    <div className="d-flex justify-content-center align-items-center my-5">
      <div className="card shadow p-3" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="row g-1">
          <div className="col-md-5">
            <img src={anime.image} alt={anime.title} className="img-fluid rounded" />
          </div>
          <div className="col-md-7">
            <div className="card-body">
              <h5 className="card-title">{anime.title}</h5>
              <p className="card-text">{anime.episodes} episodes</p>
              <p className="card-text">Has Episode: {anime.hasEpisode?.toString()}</p>
              <p className="card-text">Has Ranking: {anime.hasRanking?.toString()}</p>
              <p className="card-text">Status: {anime.status}</p>
              <p className="card-text">Type: {anime.type}</p>
              <a href={anime.link} className="btn btn-primary mt-2" target="_blank" rel="noreferrer">Watch</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeDetails;
