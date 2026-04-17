import Hero from '../Components/Hero'
import Navbar from '../Components/Navbar'
import About from '../Components/About'
import Work from '../Components/Work'
import Skills from '../Components/Skills'
import Contact from '../Components/Contact'
import Footer from '../Components/Footer'
import { useState } from 'react'
import { Toaster } from "react-hot-toast"

const Home = () => {

  return (
    <div>
        <Toaster />
        <Navbar/>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
        <Footer />
    </div>
  )
}

export default Home