import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const FindJob = () => {
  const [jobs,setJobs] = useState([])
  const [isLoading,setIsLoading] = useState(true)
  const [ error,setError] = useState(null)
  const [searchTerm,setSearchTerms] = useState('')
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
const filteredjobs = jobs.filter((job)=>{
  const lowerSearch = searchTerm.toLowerCase();
  return(
    job.title.toLowerCase().includes(lowerSearch)||
    job.company.toLowerCase().includes(lowerSearch)
  )
})

  return (
    <div className='container findjob'>
      <div className="row">
        <div className="col-12 mt-4">
          <input type="text" className='form-control' placeholder='searech by title,company or skills' value={searchTerm} onChange={(e)=>setSearchTerms(e.target.value)}/>
        </div>
        <div className="row">
          {filteredjobs.length === 0 ? (
            <div className="col-12">
              <p>No Details Available</p>
            </div>
          ):(
             <div className="col-12 md-12">
        {filteredjobs.map((ele,index)=>{
        const {imgurl,id,title,company,location,salary,type,employmentType,cgiRating,description,Days}=ele;
        return <NavLink className='nav-link'
         key={index} 
         to={`/findjob/${index}`}
         style={{cursor:'pointer'}}
         >
          <div className='card shadow my-4 mx-4 col-md-9 col-lg-9'>
          <div className='  p-5 '>
            <div className=' d-flex justify-content-between'>
          <h5>{title}</h5>
          <img src={imgurl} alt="" className='findjob-img' />
          </div>
          <div className=' d-flex'>
          <p>{company}</p>
          <p className='mx-2'>|  <i className="bi bi-geo-alt"></i> {location}</p>
          <p>| {salary}</p>
          </div>
          <div className='d-flex'>
          <p>{type}</p>   
          <p className='mx-2'>| {employmentType}</p>
          <p>| ⭐{cgiRating}</p>
          </div>
          <p>{description.length > 100 ? description.slice(0,50)+ '...' : description}</p>
          <div className='d-flex justify-content-between'>
          <p>{Days}</p>
          <i className="bi bi-bookmark"></i>
          </div>
          </div>

        </div>
        </NavLink>
        

})}

        </div>
          )}
       
        </div>
      </div>
      </div>
    
  )
}

export default FindJob
