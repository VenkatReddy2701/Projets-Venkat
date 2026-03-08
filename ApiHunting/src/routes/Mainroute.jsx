import React from 'react'
import Home from '../pages/Home'
import About from '../pages/About'
import Api from '../components/Api'
import Login from '../pages/Login'
import Footer from '../components/Footer'
import Searchbar from '../components/Searchbar'
import AnimeDetails from '../pages/AnimeDetails'
import { Routes,Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Contact from '../pages/Contact'

const Mainroute = () => {
  return (
    <>
      <Navbar/>
      {/* <Searchbar/> */}
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/api' element={<Api/>}/>
        <Route path="/api/animedetails/:id" element={<AnimeDetails/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
<Footer/>
    </>
  )
}

export default Mainroute