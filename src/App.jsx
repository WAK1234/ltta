import React from 'react'
import Header from './Components/Header'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
const App = () => {
  return (
    <div className="w-full px-6 bg-white">
      <Header />
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
