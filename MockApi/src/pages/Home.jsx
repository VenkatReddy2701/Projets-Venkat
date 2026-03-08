import React, { useEffect, useState } from 'react'
import Marquee from "react-fast-marquee";
import { Data } from '../data/data';
import { useNavigate } from 'react-router-dom';


const Home = ({isLoggedIn}) => {
  const [jobs,setJobs] = useState([])
    const [isLoading,setIsLoading] = useState(true)
    const [ error,setError] = useState(null)
    const [showAllPosts,setShowAllPosts]  = useState(false)
    const navigate = useNavigate()
  
    const LoadJobs = async ()=>{
      setIsLoading(true)
      setError(null)
      try{
        const response = await fetch('/db.json');
        if(!response.ok){
          throw new Error('Failed to fetch job listing')
        }
        const data = await response.json()
        if(Array.isArray(data.jobcardData)){
          setJobs(data.jobcardData)
        }else{
          throw new Error('data formate is incorrect')
        }
      } catch(err){
        setError ('failed to load job listing.please try again later')
      } finally{
        setIsLoading(false)
      }
    }
  
    useEffect(()=>{
      LoadJobs()
  },[])

   const handleViewMoreLess = () => {
    if(isLoggedIn){
      setShowAllPosts(!showAllPosts)
    }else{
      navigate('/login')
    }
   }
  return (
    <>
      <img src="/src/assets/img1.png" alt="" width={'100%'} height={'500px'}/>
      <div className='slider'>
      <Marquee speed={80} >
        <img src="src/assets/img2.jpg" alt="" width={'200px'}/>
        <img src="src/assets/img3.jpg" alt="" width={'100px'}/>
        <img src="src/assets/img5.jpg" alt="" width={'200px'}/>
        <img className='mx-3' src="src/assets/img6.jpeg" alt="" width={'100px'}/>
        <img className='mb-3' src="src/assets/img4.webp" alt="" width={'200px'}/>
        <img src="src/assets/img7.jpeg" alt="" width={'150px'}/>
        <img src="src/assets/img8.png" alt="" width={'300px'}/>
    </Marquee>
    </div>
    <div className="container my-5">
      <h1 className='text-center text-primary'>Choose Your Desired Category</h1>
      <div className='job-card'>
    <div className="row">
    {Data.map((ele,index)=>(
      <div key={index} className='col-4 col-sm-4 col-md-2 col-lg-2 '>
        <div className='card shadow my-4 '>
          <div className='d-flex justify-content-around p-3 '>
        <i className={`bi ${ele.icon}`}></i>
        <h5>{ele.label}</h5>
      </div>
      </div>
      </div>
    ))}
     </div>
     </div>
     </div>

     <div className='container mb-5 text-center '>
      <h1 className='text-center text-primary mb-3'>Feautered Companies Actively Hiring</h1>
      <div className='row'>
      {jobs.slice(0, showAllPosts ? jobs.length:3).map((ele,index)=>(
        <div key={index} className='col-6 col-sm-6 col-md-4 col-lg-4'>
          <div className='card-viewmore shadow mx-2 p-3 my-3'>
          <img src={(`${ele.imgurl}`)} alt="" className='company-img mx-auto '/>
            <h5>{ele.title}</h5>
            <p>{ele.company}</p>
            <p>{ele.location}</p>
            <p>{ele.type}</p>
          </div>
        </div>
      ))}
      </div>
      <div className=' my-2 '>
        <button className='btn btn-primary p-3 ' onClick={handleViewMoreLess}>
          {showAllPosts ? 'views Less' : 'Views More'}
        </button>
      </div>
     </div>

     <div className='container'>
      <h1 className='text-center text-primary mb-3'>Your Premium Services</h1>
      <div className='card shadow p-4 bg-light'>
        <div className='row'>
          <div className=' col-6 col-sm-6 col-md-3 col-lg-3 p-5 text-center '>
            <div className="btn btn-outline-primary ">
            <h5>Resume Building</h5>
            </div>
          </div>
          <div className=' col-6 col-sm-6 col-md-3 col-lg-3 p-5 text-center'>
            <div className="btn btn-outline-success">
            <h5>Ai MockInterviews</h5>
            </div>
          </div>
          <div className=' col-6 col-sm-6 col-md-3 col-lg-3 p-5 '>
            <div className="btn btn-outline-warning w-100 h-100 ">
            <h5 className=' mt-3'>Courses</h5>
            </div>
          </div>
          <div className=' col-6 col-sm-6 col-md-3 col-lg-3 p-5 text-center '>
            <div className="btn btn-outline-secondary h-100">
            <h5 className='mt-3'>JobAssistance</h5>
            </div>
          </div>
        </div>
      </div>
     </div>
     <img className='my-5' src="/src/assets/pic.png" alt="" width={'100%'} height={'500px'}/>
    </>
    
  )
}

export default Home
