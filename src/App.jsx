import React from 'react'
import './index.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
const MyComponent = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar/>
      <Hero/>
</div>
  )
}

export default MyComponent