
import React from 'react'
import DashboardIcon from '@mui/icons-material/Dashboard';
import { superAdminSidebarArr } from '@/utils/super-admin';
import SuperAdminDashboard from './superadmindashbord/SuperAdminDashboard';
export default function MainPage() {
  return (
    <section className='w-full h-full flex '>
        <div className='w-80 h-[90vh] flex flex-col gap-3 p-4 shadow-[0px_05px_5px_rgb(13,10,50)] overflow-y-scroll overflow-hidden'>
            {
                superAdminSidebarArr.map((item)=>(
                    <button className='w-52 py-3 rounded-full flex flex-col items-center justify-center gap-1 text-bgColour font-bold shadow-[0px_0px_6px_rgb(13,10,50)] active:scale-95 !transition-all !duration-300 !ease-in-out'>
                    {item.icon.src}
                    <p className='text-bgColour font-bold uppercase'>{item.title}</p>
                </button>
                ))
            }
           
        </div>
        <div className='w-full h-full'>
          <SuperAdminDashboard/>
        </div>
    </section>
  )
}
