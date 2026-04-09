import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
  import Home from './pages/Home'
  import Contacts from './pages/Contacts'
  import Education from './pages/Education'
  import Skills from './pages/Skills'
  import Weather from './pages/Weather'
  import './App.css'
const App = () => {
  return (
    <div>
      <h1>Hello</h1>
      <Navbar/>
               <Routes>
                       <Route path='/' element={<Home />} />
                       <Route path='/home' element={<Home />} />
                       <Route path='/contacts' element={<Contacts />} />
                       <Route path='/education' element={<Education />} />
                       <Route path='/skills' element={<Skills />} />
                       <Route path='/weather' element={<Weather />} />
                </Routes> 
          <Footer />

                
    </div>
  )
}

export default App