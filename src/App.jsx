import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'


// import all the pages here 
import LoaderPage from './pages/LoaderPage'
import Documentation from './pages/Documentation'
import Faculty from './pages/FacultyPage'
import Student from './pages/Documentation'
import Getstarted from './pages/Documentation'
import Incharge from './pages/InchargePage'
import Login from './pages/Login'
import ContactPage from './pages/ContactPage'
import TestingPage from './pages/TestingPage'
import ListTable from './pages/ShowListOfTable'
import Data from './pages/Data'

//import ReactToastify

import ToastProvider from './components/Toastify'


function App() {


  return (
    <>


    
      <ToastProvider />
     <Routes>

      <Route path='/' element={ <LoaderPage />} />
      <Route path='/getstarted' element={ <Getstarted />} />
      <Route path='/faculty' element={ <Faculty />} />
      <Route path='/student' element={ <Student />} />
      <Route path='/login' element={ <Login />} />
      <Route path='/home' element={ <Incharge />} />
      <Route path='/docs' element={ <Documentation />} />
      <Route path='/contact' element={ <ContactPage />} />
      <Route path='/test' element={ <TestingPage />} />
      <Route path='/list' element={ <ListTable />} />
      <Route path='/data' element={ <Data />} />
      



     </Routes>

    </>
  )
}

export default App
