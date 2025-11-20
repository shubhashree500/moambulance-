import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';

import { useRouter } from 'next/router';



export default function HospitalType() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('');



  const handleSearch = (e: any) => {
    setSearchTerm(e.target.value);
    // You can perform your search logic here
  }

 
  return (
    <section className='w-full h-full '>
    <div className='flex justify-between m-1'>
      <p className='text-gray-500 text-lg font-semibold'>Hospital Type</p>
      <span className='flex '>
        <HomeIcon className='text-bgColour text-sm  m-1' />
        <p className='text-gray-500 text-sm font-bold'>/hospital-type</p>
      </span>
    </div>
    <div className='w-full h-[85%] bg-gray-50 mt-6'>
      <div className='w-full  flex justify-end items-center text-black px-4 py-2 gap-3'>
        <span className='relative'>
          <input
            type="search"
            name=""
            id=""
            className='w-70 pl-10 text-sm p-1 rounded-md border-2 border-gray-400'
            placeholder='Search here'
            value={searchTerm}
            onChange={handleSearch}
          />
          <SearchIcon className='absolute top-1/2 left-3 -translate-y-1/2' />
        </span>
      </div>
      <table className='w-full  border mt-8  text-white' id="data-table">
        <thead>
          <tr className='w-full h-[4vh] border text-sm font-bold bg-bgColour text-white'>
            <th className='border'>Sl No.</th>
            <th className='border'>Name</th>
            <th className='border'>Status</th>
          </tr>
        </thead>


        <tbody >
          <tr className='w-full border text-sm h-[4vh]'>
            <td className='border text-center text-black'>1</td>
            <td className='border text-center text-black'>Multispecialty</td>
            <td className='border text-center text-black'>Active</td>       
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  )
}
