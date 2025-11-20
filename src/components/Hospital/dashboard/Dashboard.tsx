import { dashboardArr1, dashboardArr2 } from '@/utils/dashboard'
import React from 'react'
import BusinessIcon from '@mui/icons-material/Business';
import HomeIcon from '@mui/icons-material/Home';


export default function Dashboard() {
    return (
        <section className='w-full h-screen ml-5 '>
            <span className='flex justify-between'>
                <p className='text-gray-500 text-xl font-bold'> Dashboard</p>
                <span className='flex '>
                    <HomeIcon className='text-bgColour m-1' />
                    <p className='text-gray-500 text-xl font-bold'> /Dashboard</p>
                </span>
            </span>
            <div className='flex items-center justify-center'>
                <div className=' w-[30%] h-[85vh] flex flex-col  '>
                    {
                        dashboardArr1.map((item) =>
                            <span className=' w-full h-[27%] flex  px-2  p-2 shadow-md rounded gap-14' key={item.id}>
                                <span className='w-full flex flex-col  gap-5 '>
                                    <p className='text-gray-600 text-xs uppercase '>{item.title}</p>
                                    <p className='text-bgColour lg:text-2xl font-bold'>{item.coundown}</p>
                                    <span className='flex gap-1'>
                                        <BusinessIcon className='!text-bgColour !text-xs' />
                                        <span className='w-fit '></span>
                                        <p className='text-bgColour text-xs font-semibold capitalize '>{item.viewinside}</p>
                                    </span>
                                </span>
                                <span className='w-full flex flex-col justify-between items-end'>
                                    <p className='text-bgColour capitalize font-bold '>{item.number} </p>
                                        <img src={item.icons.src} alt='' className='w-[30%] h-[30%] object-contain' />
                                </span>
                            </span>
                        )
                    }
                </div>
                <div className='w-full h-[90vh] flex flex-col gap-6 p-6'>
                    <div className=' w-full h-full rounded-s-xl overflow-hidden'>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.271023033684!2d85.84975087614916!3d20.289046012771887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a78a544a92bd%3A0x74ce3c5275336082!2sMOAMBULANCE!5e0!3m2!1sen!2sin!4v1696318597137!5m2!1sen!2sin" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className='w-full h-full'></iframe>
                    </div>
                    <div className='w-full h-[25%] flex justify-between items-center '>
                        {
                            dashboardArr2.map((item) =>

                                    <span className=' w-full flex flex-col shadow-lg  justify-center items-center p-10' key={item.id}>
                                    <p className='text-bgColour text-sm uppercase'>{item.title}</p>
                                    <p className='text-gray-600'>{item.number}</p>
                                    <img src={item.icon.src} alt='' className='w-8 h-8 object-contain' />
                                  </span>

                            )
                        }

                    </div>
                </div>
            </div>
        </section>



    )
}
