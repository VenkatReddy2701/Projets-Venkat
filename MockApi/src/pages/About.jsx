import React from 'react'

const About = () => {
  return (
    <div className='about'>
    <div className='row '>
      <div className='col-12 col-sm-12 col-md-6 col-lg-6'>
      <img src="/src/assets/pic3.jpg" alt="" width={'100%'}/>
      </div>
      <div className='col-12 col-sm-12 col-md-6 col-lg-6 py-5 my-5 '>
        <h1 className='mx-4'><b>Find your dream job!</b></h1>
        <p className='mx-4'><b>We have more than 1400 jobs waiting for you</b></p>
      <form className="d-flex mx-4" role="search">
        <input className="form-control me-2 p-2 " type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-primary" type="submit">Search</button>
      </form>
  </div>
        
      <div className='ab-card1 col-12 col-sm-12 col-md-5 col-lg-5 p-5 my-5 mx-5 rounded text-light' >
        <h2>Looking For a Job?</h2>
        <p>Your next role could be with one of our top ipsum dolor leading organizations.</p>
        <button className='btn btn-outline-light'>Apply Now</button>
      </div>
      <div className='ab-card2 col-12 col-sm-12 col-md-5 col-lg-5 p-5 my-5 mx-5 rounded p-5 text-light'>
        <h2>Are You Recruiting?</h2>
        <p>search for the perfect Resume in our database and find the perfect candidate for your business.</p>
        <button className='btn btn-outline-light'>Post a Job</button>
      </div>
      </div>

      <div className="row">
      <div className='col-12 col-sm-12 col-md-6 col-lg-6 p-5'>
        <h3><b>Choose a package</b></h3>
        <p>Elevate your job listing's visibility with our tailored paid submission packages. 
          Choose one of our packages to maximize exposure and attract top-tier candidates.</p>
          <button className='btn btn-warning '>Premium</button>
          <button className='btn btn-primary mx-3'>LEARN MORE</button>
      </div>
      <div className='col-6 col-sm-6 col-md-6 col-lg-6 d-flex  p-2'>
        <div className='ab-card3 mx-5 p-5 rounded'>
          <h3>Basic</h3>
          <h1>$39</h1>
          <p>10 Listings</p>
          <p>Visible for 30 days</p>
          <p>24/7 Support</p>
          <button className='btn btn-primary'>BUY NOW</button>
          </div>
          
        <div className='ab-card4 p-5 rounded'>
          <h3>Premium</h3>
          <h1>$79</h1>
          <p>30 Listings</p>
          <p>Visible for 90 days</p>
          {/* <p>1 Featured Job</p> */}
          <p>24/7 Premium Support</p>
          <button className='btn btn-primary'>BUY NOW</button>
        </div>
        </div>
        </div>
      </div>
      
    
  )
}

export default About

