import { superAdminDashboardArrOne, superAdminFooterArr } from '@/utils/super-admin'
import React from 'react'

export default function SuperAdminDashboard() {
  return (
    <section className='w-full flex flex-col'>
    <section className='!w-full h-full flex  gap-4 '>
        <div className='w-[25%] flex flex-col gap-2 p-2 '>
          {
            superAdminDashboardArrOne.map((item, index)=>(
              <div className='w-full h-40 rounded-md shadow-[0px_5px_8px_rgb(13,10,50)] flex flex-col items-center justify-center gap-2 p-2' key={index}>
              <span className='w-full flex items-center justify-between '>
                <p className='text-gray-600 text-sm capitalize'>{item.title}</p>
                <p className='text-bgColour text-sm capitalize'>{item.retio}</p>
              </span>
              <p className='text-xl font-bold text-bgColour w-full text-start'>{item.amount}</p>
              <span className='w-full flex items-center justify-between'>
                <span>
                  <p className='text-gray-600 text-sm  capitalize'>updated time : <span className='text-bgColour'>{item.updatedTime}</span></p>
                  <button className='text-bgColour text-sm capitalize'>view inside</button>
                </span>
                {item.icon}
              </span>
            </div>
            ))
          } 
        </div>
        <div className='col-span-2 w-full h-full'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.2710230335792!2d85.84975087391092!3d20.289046012776218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a78a544a92bd%3A0x74ce3c5275336082!2sMOAMBULANCE!5e0!3m2!1sen!2sin!4v1697799543366!5m2!1sen!2sin" loading="lazy" className='w-full h-full' referrerPolicy="no-referrer-when-downgrade"/>
        </div>
        <div className='w-[25%] flex flex-col gap-2 p-2 '>
          {
            superAdminDashboardArrOne.map((item, index)=>(
              <div className='w-full h-40 rounded-md shadow-[0px_5px_8px_rgb(13,10,50)] flex flex-col items-center justify-center gap-2 p-2' key={index}>
              <span className='w-full flex items-center justify-between '>
                <p className='text-gray-600 text-sm capitalize'>{item.title}</p>
                <p className='text-bgColour text-sm  capitalize'>{item.retio}</p>
              </span>
              <p className='text-xl font-bold text-bgColour w-full text-start'>{item.amount}</p>
              <span className='w-full flex items-center justify-between'>
                <span>
                  <p className='text-gray-600 text-sm   capitalize'>updated time : <span className='text-bgColour'>{item.updatedTime}</span></p>
                  <button className='text-bgColour text-sm  capitalize'>view inside</button>
                </span>
                {item.icon}
              </span>
            </div>
            ))
          }
           
        </div>
    </section>
    <section className='w-full flex item-center justify-between gap-2 my-10'>
      {
        superAdminFooterArr.map((item)=>(
          <div className='w-full flex flex-col items-center justify-center p-6 gap-2 border-r border-gray-400' key={item.id}>
          {item.icon}
          <h2 className='text-center font-bold uppercase text-bgColour'>{item.title}</h2>
          <p className='text-lg font-bold text-center'>{item.amount}</p>
        </div>
        ))
      }
     
    </section>
    </section>
  )
}
