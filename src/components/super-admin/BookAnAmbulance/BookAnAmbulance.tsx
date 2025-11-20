import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import NearMeIcon from '@mui/icons-material/NearMe';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import InputAdornment from '@mui/material/InputAdornment';


export default function BookAnAmbulance() {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');

  const handleSourceChange = (event: any) => {
    setSource(event.target.value);
  };

  const handleDestinationChange = (event: any) => {
    setDestination(event.target.value);
  };
  return (
    <section className='w-full h-screen'>
      <div className='w-full h-screen rounded-s-xl overflow-hidden  relative'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.271023033684!2d85.84975087614916!3d20.289046012771887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a78a544a92bd%3A0x74ce3c5275336082!2sMOAMBULANCE!5e0!3m2!1sen!2sin!4v1696318597137!5m2!1sen!2sin" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className='w-full h-full'></iframe>
        <div className='absolute top-0 -left-6 p-5 w-full'>
          <button className='bg-red-600 p-2 text-white font-bold hover:bg-cyan-600'>
            GO TO DASHBOARD
          </button>

          <div className="w-full bg-gray-200 mx-auto flex flex-col gap-1 items-center max-w-sm p-1 rounded-lg">
            <div className='w-full flex center'>
              <InputAdornment position="start">
                <NearMeIcon className='text-cyan-600' />
              </InputAdornment>
              <input className='w-full text-lg bg-gray-200 p-1  h-10 rounded '
                id="source"
                placeholder="Enter Source"
                value={source}
                onChange={handleSourceChange}
              />
            </div>
            <div className='w-full bg-cyan-600 h-[1px]'></div>
            <div className='w-full flex center'>
              <InputAdornment position="start">
                <FmdGoodIcon className='text-cyan-600' />
              </InputAdornment>
              <input className='w-full bg-gray-200 text-black p-1 text-lg h-10 rounded'
                id="destination"
                placeholder="Enter Destination"
                value={destination}
                onChange={handleDestinationChange}
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
