import React, { useEffect, useState } from 'react';
import Approuter from './routes/Approuter';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isEmployerLoggedIn, setIsEmployerLoggedIn] = useState(false);

  useEffect(() => {
    const loginStatus = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loginStatus);
    const employerLoginStatus = localStorage.getItem('isEmployerLoggedIn') === 'true';
    setIsEmployerLoggedIn(employerLoginStatus);
  }, []);

  return (
    <Approuter isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} isEmployerLoggedIn={isEmployerLoggedIn} setIsEmployerLoggedIn={setIsEmployerLoggedIn}/>
  );
};

export default App;
