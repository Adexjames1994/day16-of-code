import React from 'react'
import Hero from './Components/Hero'
import BestSelling from './Components/BestSelling'
import Treatment from './Components/Treatment'
import Moisturized from './Components/Moisturized'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Social from './Components/Social'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero/>
      <BestSelling/>
      <Treatment/>
      <Moisturized/>
      <Social/>
      <Footer/>
    </div>
  )
}

export default App