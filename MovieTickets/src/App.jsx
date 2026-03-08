import React from "react";
import Card from "./Components/Card";

const App = () => {
  const movieData = [
    {
      title: "Kantara",
      showtimes: ["9:30 AM", "12:45 PM", "5:30 PM"],
      theater: "INOX South City, Kolkata",
      rating: 4.8,
      language: "Telugu",
      genre: "Fantasy",
      isFull: true,
      isFree: false,
      image: "https://opendigest.in/wp-content/uploads/2022/10/kantara-poster.jpg"
    },
    {
      title: "RRR",
      showtimes: ["11:00 AM", "2:30 PM", "7:45 PM"],
      theater: "PVR Forum Mall, Bengaluru",
      rating: 5,
      language: "Telugu",
      genre: "Drama",
      isFull: true,
      isFree: false,
      image: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202203/FOwlLrrVsAIMEi7_1200x768.jpeg?size=690:388"
    },
    {
      title: "Rocketry",
      showtimes: ["11:45 AM", "3:15 PM", "6:45 PM"],
      theater: "PVR Select Citywalk, Delhi",
      rating: 4.6,
      language: "Telugu",
      genre: "Biography",
      isFull: false,
      isFree: true,
      image: "https://www.hindustantimes.com/ht-img/img/2023/08/24/1600x900/rocketry_1692881922224_1692881922532.png"
    },
    {
      title: "Drishyam 2",
      showtimes: ["10:00 AM", "1:00 PM", "8:00 PM"],
      theater: "Luxe Cinemas, Chennai",
      rating: 4.2,
      language: "Malayalam",
      genre: "Mystery",
      isFull: false,
      isFree: true,
      image: "https://assets.thehansindia.com/h-upload/2021/02/19/1032291-drishyam-2-movie-review.webp"
    },
    {
      
      title: "Pathaan",
      showtimes: ["10:30 AM", "1:15 PM", "6:00 PM"],
      theater: "INOX GVK One, Hyderabad",
      rating: 4.5,
      language: "Hindi",
      genre: "Action",
      isFull: false,
      isFree: false,
      image: "https://i.ytimg.com/vi/erLgHUpnN_k/maxresdefault.jpg"
    },
    {
      title: "Rocketry",
      showtimes: ["11:45 AM", "3:15 PM", "6:45 PM"],
      theater: "PVR Select Citywalk, Delhi",
      rating: 4.6,
      language: "English",
      genre: "Biography",
      isFull: false,
      isFree: true,
      image: "https://www.hindustantimes.com/ht-img/img/2023/08/24/1600x900/rocketry_1692881922224_1692881922532.png"
    },
    {
      
      title: "Kantara",
      showtimes: ["9:30 AM", "12:45 PM", "5:30 PM"],
      theater: "INOX South City, Kolkata",
      rating: 4.8,
      language: "Kannada",
      genre: "Fantasy",
      isFull: true,
      isFree: false,
      image: "https://opendigest.in/wp-content/uploads/2022/10/kantara-poster.jpg"
    },
    {
      title: "RRR",
      showtimes: ["11:00 AM", "2:30 PM", "7:45 PM"],
      theater: "PVR Forum Mall, Bengaluru",
      rating: 5,
      language: "Hindi",
      genre: "Drama",
      isFull: true,
      isFree: false,
      image: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202203/FOwlLrrVsAIMEi7_1200x768.jpeg?size=690:388"
    },
    {
      title: "Drishyam 2",
      showtimes: ["10:00 AM", "1:00 PM", "8:00 PM"],
      theater: " PVR Cinemas,Lulu Mall, Hyderabad",
      rating: 4.2,
      language: "Telugu",
      genre: "Suspence",
      isFull: false,
      isFree: true,
      image:"https://assets.thehansindia.com/h-upload/2021/02/19/1032291-drishyam-2-movie-review.webp"
    },
  ];

  return (
    <div className="min-vh-100 py-5"  style={{ backgroundColor: " pink " }}>
      <div className="container">
        <div className="text-center text-black mb-5">
          <h1 className="display-5 fw-bold">🎥 MovieArts :)</h1>
          <p className="lead">Show Movie Timings & Theater details at a glance!</p>
        </div>
        <div className="row g-4">
          {movieData.map((movie, index) => (
            <div className="col-sm-4 col-md-4 col-lg-4 d-flex" key={index}>
              <Card {...movie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
