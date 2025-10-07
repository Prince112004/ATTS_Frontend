import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'


// import all the pages here 
import LoaderPage from './pages/LoaderPage'
import Documentation from './pages/Documentation'
import Faculty from './pages/FacultyPage'
import Student from './pages/Documentation'
import Getstarted from './pages/Documentation'
import Incharge from './pages/Documentation'
import Login from './pages/Login'
import ContactPage from './pages/ContactPage'
import TestingPage from './pages/TestingPage'

//import ReactToastify

import ToastProvider from './components/Toastify'


function App() {


  return (
    <>


    
      <ToastProvider />
     <Routes>

      <Route path='/loader' element={ <LoaderPage />} />
      <Route path='/faculty' element={ <Faculty />} />
      <Route path='/student' element={ <Student />} />
      <Route path='/login' element={ <Login />} />
      <Route path='/getstarted' element={ <Getstarted />} />
      <Route path='/incharge' element={ <Incharge />} />
      <Route path='/docs' element={ <Documentation />} />
      <Route path='/contact' element={ <ContactPage />} />
      <Route path='/test' element={ <TestingPage />} />



     </Routes>

    </>
  )
}

export default App
