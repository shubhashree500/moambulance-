import React from 'react'
import HomeIcon from '@mui/icons-material/Home';


export default function TotalRides() {
  return (
  <section className='w-full h-full'>
 <div className='flex justify-between m-1'>
        <p className='text-gray-500 text-xl font-bold'>Total Rides</p>
        <span className='flex '>
            <HomeIcon className='text-bgColour m-1' />
            <p className='text-gray-500 text-xl font-bold'>/reports</p>
        </span>
    </div>
  </section>
   

  )
}
