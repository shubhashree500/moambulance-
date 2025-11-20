import { ma_logo, main_logo } from '@/assets/header'
import React from 'react'
import WidgetsIcon from '@mui/icons-material/Widgets';
import SearchIcon from '@mui/icons-material/Search';
import BusinessIcon from '@mui/icons-material/Business';
import CropFreeIcon from '@mui/icons-material/CropFree';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CachedIcon from '@mui/icons-material/Cached';
import KeyIcon from '@mui/icons-material/Key';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
export default function Header() {
  return (
    <section className='w-full h-20 shadow-md sticky top-0 bg-white z-[999]'>
        <div className='w-full !h-full main-container flex item-center justify-between relative'>
          <picture className='w-[50%] h-full flex items-center justify-start '>
            <img src={main_logo.src} alt="" className='h-12 w-auto object-cover' />
          </picture>
          <span className='w-[1px] h-12 bg-black m-auto'></span>
          <div className='w-[90%] flex items-center justify-start gap-4 p-2'>
            <WidgetsIcon className='!text-bgColour !text-3xl'/>
            <span className='relative'>
              <input type="search" name="" id="" className='rounded-full border border-bgColour w-60 h-9 text-gray-900 pl-4' placeholder='Hospital' />
              <SearchIcon className='!text-bgColour absolute top-1/2 -translate-y-1/2 right-2 '/>
            </span>
          </div>
          <div className='w-[70%] flex items-center justify-start gap-2 p-2'>
              <BusinessIcon className='!text-bgColour !text-5xl'/>
              <span className='w-fit cursor-pointer active:scale-90 !transition-all !duration-300 !ease-in-ou'>
                <p className='font-bold font-lg'>Corporate partner </p>
                <span className='flex justify-between w-full'>
                  <p className='font-bold'>15</p>
                  <p className='text-bgColour capitalize font-bold'>view inside</p>
                </span>
              </span>
          </div>
          <div className='w-full p-2 flex items-center justify-between gap-3'>
            <span className='flex items-center justify-start gap-3'>
            <span className='p-2 rounded-full shadow-[0px_0px_8px_rgb(13,10,50)] cursor-pointer active:scale-90 !transition-all !duration-300 !ease-in-out'><CropFreeIcon className='!text-bgColour !text-3xl'/></span>
          <span className='p-2 rounded-full shadow-[0px_0px_8px_rgb(13,10,50)] cursor-pointer active:scale-90 !transition-all !duration-300 !ease-in-out'>
          <NotificationsIcon className='!text-bgColour !text-3xl'/>
          </span>
          <span className='p-2 rounded-full shadow-[0px_0px_8px_rgb(13,10,50)] cursor-pointer active:scale-90 !transition-all !duration-300 !ease-in-out'>
          <CachedIcon className='!text-bgColour !text-3xl '/>
          </span>
            </span>
         
          <span className='px-4 h-16 flex gap-2 p-2 shadow-md rounded group cursor-pointer !transition-all !duration-300 !ease-in-out'>
            <img src={ma_logo.src} alt="" className='h-12 w-auto object cover' />
            <span>
              <p className='text-bgColour'>Wellcome</p>
              <p className='text-bgColour capitalize font-bold'>mo ambulance</p>
            </span>
            <span className='p-3 bg-white shadow-[0px_0px_8px_rgb(13,10,50)] absolute top-16 right-9 opacity-0 group-hover:opacity-100 !transition-all !duration-700 !ease-in-out rounded'>
              <span className='flex gap-2'>
                <KeyIcon className='!text-bgColour'/>
              <p className='text-bgColour'>change password</p>
              </span>
              <span className='flex gap-2'>
                <PowerSettingsNewIcon className='!text-bgColour'/>
              <p className='text-bgColour'>log out</p>
              </span>
            </span>
          </span>
          </div>
          
        </div>
    </section>
  )
}
