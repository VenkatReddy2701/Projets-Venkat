import React from 'react';
import {   Route, Routes, useLocation,  } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Home from '../pages/Home';
import Layout from '../components/Layout';
import FindJob from '../pages/FindJob';
import Login from '../components/Login';
import EmployerLogin from '../components/EmployerLogin';
import JobCardDetails from '../pages/JobCardDetails';
import Protectedrouter from './Protectedrouter';
import EmployerRegister from '../components/EmployerRegister';
import Employee from '../pages/Employee';
import EmployeeLayout from '../components/EmployeeLayout';
import CreateJob from '../pages/CreateJob';
import EmployeeProfile from '../pages/EmployeeProfile';
import PostedJob from '../pages/PostedJob';

const Approuter = ({isLoggedIn,setIsLoggedIn,isEmployerLoggedIn,setIsEmployerLoggedIn,}) => {
  const location = useLocation();

  const showNavbarFooter =
    location.pathname !== '/login' &&
    (location.pathname === '/' ||
      location.pathname === '/about' ||
      location.pathname === '/contact' ||
      location.pathname.startsWith('/findjob'));

  return (
    <>
      {showNavbarFooter && (
        <Navbar setIsLoggedIn={setIsLoggedIn} setIsEmployerLoggedIn={setIsEmployerLoggedIn}/>
      )}

      <Routes>
       
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path='/employerRegister' element={<EmployerRegister />}/>
        <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
        <Route path="/about" element={<About isLoggedIn={isLoggedIn} />} />
        <Route path="/contact" element={<Contact isLoggedIn={isLoggedIn} />} />
        <Route path="/findjob" element={<Protectedrouter isLoggedIn={isLoggedIn}><Layout /></Protectedrouter>}>
        <Route index element={<FindJob />} />
        <Route path=":id" element={<JobCardDetails />} />
        </Route>
        <Route path="/employerlogin" element={<EmployerLogin setIsEmployerLoggedIn={setIsEmployerLoggedIn} />}/>
        <Route path="/employee" element={<EmployeeLayout />}>
        <Route path="/employee" element={<Employee />} />
        <Route path="/employee/employeeprofile" element={<EmployeeProfile />} />
        <Route path="/employee/createjob" element={<CreateJob />} />
        <Route path="/employee/postedjob" element={<PostedJob />} />
        </Route>
      </Routes>

      {showNavbarFooter && <Footer />}
    </>
  );
};

export default Approuter;
