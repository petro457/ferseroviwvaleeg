import React from 'react'

function About() {
  return (
    <div className='bg-[#EBC1AE] p-4 flex justify-between'>
      <div>
        <h1 className='text-3xl font-bold '>Cozy meets refined on Balmain's waterfront. </h1>
        <div className='flex gap-4 mt-4'>

          <button className='bg-black text-white w-48 h-12'>
            Book on Resy
          </button>

          <button className='bg-black text-white w-48 h-12'>
            Dining Experiences
          </button>

        </div>
      </div>



      <div className='mt-4 flex gap-4'>
        <button>
          24 Darling Street, Balmain
        </button>
        <ul className='text-gray-500 gap-2 flex flex-col'>
          <li>Monday:5pm-8pm</li>
          <li>Tuesday:5pm-8pm</li>
          <li>Wednesday:5pm-8pm</li>
          <li>Thursday:5pm-8pm</li>
          <li>Friday:5pm-8pm</li>
          <li>Saturday:5pm-8pm</li>
          <li>Sunday:5pm-8pm</li>
        </ul>
      </div>
   </div>
   )}

export default About