import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className=' footer bg-dark text-light '>
    <div className='row'>
        <div className='col-6 col-sm-6 col-md-3 col-lg-3 p-5'>
        <p className='text-secondary'><b>ENVATO MARKET</b></p>
        <NavLink className="nav-link active" aria-current="page" to='/terms' >Terms</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/licenses' >Licenses</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/marketapi' >Market API</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/cookies' >Cookies</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/cookiesettings' >Cookie Settings</NavLink>
        </div>
        <div className='col-6 col-sm-6 col-md-3 col-lg-3 p-5'>
        <p className='text-secondary'><b>HELP</b></p>
        <NavLink className="nav-link active" aria-current="page" to='/help center' >Help Center</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/authors' >Authors</NavLink>
        </div>
        <div className='col-6 col-sm-6 col-md-3 col-lg-3 p-5'>
        <p className='text-secondary'><b>OURCOMMUNITY</b></p>
        <NavLink className="nav-link active" aria-current="page" to='/home' >Home</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/about' >About</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/findjob' >FindJob</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/contact' >Contact</NavLink>
        </div>
        <div className='col-6 col-sm-16 col-md-3 col-lg-3 p-5'>
        <p className='text-secondary'><b>MEET ENVATO</b></p>
        <NavLink className="nav-link active" aria-current="page" to='/community' >About Envato</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/blog' >Careers</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/marketapi' >Privacy Policy</NavLink>
        <NavLink className="nav-link active" aria-current="page" to='/cookies' >Sitemap</NavLink>
        </div>
        <div className='d-flex justify-content-center mb-3'>
        <NavLink><i className="bi bi-facebook mx-2 fs-4"></i></NavLink>
        <NavLink><i className="bi bi-youtube mx-2 fs-4"></i></NavLink>
        <NavLink><i className="bi bi-twitter mx-2 fs-4"></i></NavLink>
        <NavLink><i className="bi bi-instagram mx-2 fs-4"></i></NavLink>
        <NavLink><i className="bi bi-linkedin mx-2 fs-4"></i></NavLink>
        </div>
        <hr />
        <p className='text-center'>© 2025 Envato Pty Ltd. Trademarks and brands are the property of their respective owners.</p>
    </div>
    </footer>
  )
}

export default Footer
