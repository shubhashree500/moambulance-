import { hospitalArr } from '@/utils/hospital'
import { useRouter } from 'next/router'
import React from 'react'

export default function HospitalSidebar() {
    const router= useRouter()
  return (

 <div className='w-80 h-[90vh] flex flex-col gap-3 p-4 shadow-[0px_5px_8px_rgb(13,10,50)] overflow-y-scroll  sticky top-20 barOne'>
    {
      hospitalArr.map((item, index) => (
        <div className='w-fit h-fit group relative'>
        <button className='w-52 py-3 rounded-full flex flex-col items-center justify-center gap-1 text-bgColour font-bold shadow-[0px_0px_6px_rgb(13,10,50)] active:scale-95 !transition-all !duration-300 !ease-in-out  '
        onClick={() => {
          router.push(`${item.path}`)
      }} 
         >
          <img src={item.icon.src} className='w-10 h-10 ' />
          <p className='text-bgColour font-bold text-sm uppercase'>{item.title}</p>
      
        </button>
        {
          item.subnav &&
          <div className='w-60 h-auto absolute left-0 top-20 hidden group-hover:block z-50 bg-white'>
          {
            item.subnav?.map((val:any)=>(
              <button className='text-bgColour font-bold w-52 py-3 shadow-[0px_0px_6px_rgb(13,10,50)] rounded-full my-1' onClick={()=>{router.push(`${val.path}`)}}>{val.title}</button>
            ))
          }
          </div>
         }
        </div>
      ))
    }
     
  </div>

   
   
  )
}
