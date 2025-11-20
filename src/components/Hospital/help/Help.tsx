import React from 'react'
import HomeIcon from '@mui/icons-material/Home';
import CallIcon from '@mui/icons-material/Call';
import MailIcon from '@mui/icons-material/Mail';
import LanguageIcon from '@mui/icons-material/Language';
import Link from 'next/link';

export default function Help() {
    return (
        <section className='w-full h-full'>
            <div className='flex justify-between m-1'>
                <p className='text-gray-500 text-xl font-bold'>Help</p>
                <span className='flex '>
                    <HomeIcon className='text-bgColour m-1' />
                    <p className='text-gray-500 text-xl font-bold'>/help</p>
                </span>
            </div>
            <div className='w-full h-auto flex flex-col justify-center items-center m-4'>
                <p className='text-black text-3xl capitalize font-semibold'>contact us</p>
                <span className='h-1 w-[15%] border bg-slate-400 m-5'></span>
            </div>
            <div className='w-full h-auto flex flex-col ml-[10%] mt-[5%] justify-start items-start m-4 gap-6'>
                <p className='text-black text-lg capitalize font-base'> 24x7 Help Desk </p>
                <span className='h-1 w-[8%] border bg-pink-300'></span>
                <p className='text-black text-base capitalize font-base'>We're here to help you. </p>
                <div className='w-full flex justify-start items-start gap-4'>
                    <CallIcon className='text-cyan-700 text-3xl' />
                    <p className='text-black text-base capitalize font-base'>Phone:</p>
                    <p className='text-bgColour text-base font-base'>18002572115</p>
                </div>
                <div className='w-full flex justify-start items-start gap-4'>
                    <MailIcon className='text-cyan-700 text-3xl' />
                    <p className='text-black text-base capitalize font-base'>Email:</p>
                    <p className='text-bgColour text-base  font-base'>info@moambulance.in</p> 
                </div>
                <div className='w-full flex justify-start items-start gap-4'>
                    <LanguageIcon className='text-cyan-700 text-3xl' />
                    <p className='text-black text-base capitalize font-base'>Website:</p>
                    <Link href={'https://moambulance.in/'} className='text-bgColour text-base font-base'>https://moambulance.in/</Link>
                </div>

            </div>
        </section>
    )
}
