import React from 'react'
import { NavLink } from 'react-router-dom'

const Contact = () => {
  return (
    <form className=' contact'>
      <div className="row">
      <div className='col-12 col-sm-12 col-md-6 col-lg-6'>
      <div className='  p-5'>
      <div className="form-floating mb-3  ">
      <input type="name" className="form-control" id="floatingInput" placeholder="Yourname"/>
      <label for="floatingInput">Yourname</label>
    </div>

    <div className='d-flex '>
      <div className="form-floating mb-2 col-sm-6 p-1 ">
      <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com"/>
      <label for="floatingInput">Email address</label>
    </div>
    <div class="form-floating col-sm-6 p-1">
      <input type="text" className="form-control " id="floatingPassword" placeholder="number"/>
      <label for="floatingPassword">Phone number</label>
  </div>
  </div>

  <div className="mb-3 ">
  <label for="floatingInput"></label>
  <textarea className="form-control" id="exampleFormControlTextarea1" rows="4" placeholder='message'></textarea>
</div>
    <button className='btn btn-primary col-sm-3'>Submit</button>
    </div>
    </div>

    <div className='col-12 col-sm-12 col-md-6 col-lg-6  p-5 text-dark'>
      <h1 className='text-dark'><b>Contact Us</b></h1>
      <p>For questions,technical assistance,or collaboration opportunities Via the contact information provided.</p>
      <div className='my-5'>
      <p><i className="bi bi-telephone-fill "><span className='mx-2'>+123-456-7890</span></i><br /></p>
      <p><i className="bi bi-envelope"><span className='mx-2 '>hello@reallygreatsite.com</span></i><br /></p>
      <p><i className="bi bi-geo-alt-fill"><span className='mx-2'>123 Anywhere St..,AnyCity ST 1234</span></i></p>
      </div>

    </div>
    </div>
    </form>
  )
}

export default Contact
