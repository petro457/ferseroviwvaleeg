import React from 'react'
import heroImage from "../../image/imgPetro.png"
const Hero = () => {
  return (
    <div>
        <img src={heroImage} alt="img" className='w-full h-[500px]' />
    </div>
  )
}

export default Hero