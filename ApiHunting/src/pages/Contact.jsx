import React from 'react'
import { useState } from 'react'

const Contact = () => {
    const [email, setEmail] = useState('')
    const [number, setNumber] = useState('')
    const [text, setText] = useState('')

    // function for form
    const handlecahnge = (e, name) => {
        if (name === 'email') {
            setEmail(e.target.value)
        } else if (name === 'number') {
            setNumber(e.target.value)
        } else if (name === 'text') {
            setText(e.target.value)
        }else{
            nomatter
        }
    }

    //function for submit
    const HandleSubmit = () => {
        e.preventDefault()
    }
    return (
        <>
        <img src="/src/assets/animebanner.png" alt="" id='img'/>
        <div className='container p-3'>
            <div className="row">
                <div className="col-12 col-sm-12 col-md-6 col-lg-6">
                    <img src="/src/assets/poster.jpg" alt="no image" id='img'/>
                </div>
                <div className="col-12 col-sm-12 col-md-6 col-lg-6">
                    <form onSubmit={HandleSubmit}>
                        <div class="mb-3">
                            <input type="email" name='email' className="form-control" id="exampleInputEmail1" placeholder='email' value={email} onChange={(e) => handlecahnge(e, 'email')} required />
                            <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div class="mb-3">
                            <textarea type="text" name='text' className="form-control" id="exampleInputPassword1" placeholder='message' value={text} onChange={(e) => handlecahnge(e, 'text')} required />
                        </div>
                        <div class="mb-3">
                            <input type="text" name='number' className="form-control" id="exampleInputPassword1" placeholder='number' value={number} onChange={(e) => handlecahnge(e, 'number')} required />
                        </div>
                        <button type="submit" class="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>

        </div>
        </>
    )
}

export default Contact
