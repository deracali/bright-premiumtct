import { useState } from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import './App.css'
import Home from './pages/Home/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About/about'
import Services from './pages/Services/Services'
import Pricing from './pages/Pricing/Pricing'
import TrackNumberForm from './pages/Form/TrackNumberForm'

function App() {


  return (
    <>
  <BrowserRouter>
          <Header/>
        <Routes>
         <Route path="/" exact element={<Home/> } />    
         <Route path="/about" exact element={<About/> } />    
         <Route path="/services" exact element={<Services/> } />    
         <Route path="/tracking" exact element={<TrackNumberForm/> } />    
         <Route path="/price" exact element={<Pricing/> } />    
        </Routes>
        <Footer/>
        </BrowserRouter>    </>
  )
}

export default App
