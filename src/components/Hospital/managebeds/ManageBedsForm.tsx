import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import { Dialog, TextField } from "@mui/material";
import { useRouter } from 'next/router';

export default function ManageBedsForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        EmergencyBed : '',
        NICUBed:"",
        EmergencyDoctor:"",
        ICUBed:'',
        dialysisBed:'',
        Phone:'',
    });
    const [isOpen, setIsOpen] = useState(false);

    const handleChange = (e:any) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e:any) => {
        e.preventDefault();
        // Do something with the formData
        console.log(formData);
        setIsOpen(false);
    };
  
    return (
    
        <section className='w-full h-screen bg-slate-100 '>
            <div className='flex justify-between'>
                <p className='text-gray-500 text-xl font-bold'>Manage Beds</p>
                <span className='flex '>
                    <HomeIcon className='text-bgColour m-1' />
                    <p className='text-gray-500 text-xl font-bold'>/ hospitals / manage-beds</p>
                </span>
            </div>


            <div className='w-full bg-white  mt-10'>
                <form className='  h-auto w-full p-6 flex flex-col items-center justify-center gap-2 relative ' onSubmit={handleSubmit}>

                    <div className=' w-full flex gap-6'>
                        <div className='w-full flex flex-col gap-6' >
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>Emergency Bed:</label>
                                <TextField className=''
                                    fullWidth
                                    name="EmergencyBed"
                                    label=" Enter Emergency Bed"
                                    value={formData.EmergencyBed}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>NICU Bed:</label>
                                <TextField className=''
                                    fullWidth
                                    name="NICUBed"
                                    label="Enter NICU Bed"
                                    value={formData.NICUBed}
                                    onChange={handleChange} 

                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>Emergency Doctor:</label>
                                <TextField className=''
                                    fullWidth
                                    name="EmergencyDoctor"
                                    label=" Enter Emergency Doctor"
                                    value={formData.EmergencyDoctor}
                                    onChange={handleChange} 
                                />
                            </div>
                        </div>
                        <div className='w-full flex flex-col gap-6'>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>ICU Bed:</label>
                                <TextField className=''
                                    fullWidth
                                    name="ICUBed"
                                    label="Enter ICU Bed"
                                    value={formData.ICUBed}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>dialysis Bed:</label>
                                <TextField className=''
                                    fullWidth
                                    name="dialysisBed"
                                    label="Enter dialysis Bed"
                                    value={formData.dialysisBed}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>Phone:</label>
                                <TextField className=''
                                    fullWidth
                                    name="Phone"
                                    label="Enter Phone Number"
                                    value={formData.Phone}
                                    onChange={handleChange} 
                                />
                            </div>
                        </div>
                    </div>



                    <div className='w-full flex justify-end items-center gap-6 mt-8'>
                        <button type="button" className='w-1/6  px-2 py-2 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-bold text-xl capitalize bg-red-600 flex gap-1'
                         onClick={() => setIsOpen(false)}>
                            cancel
                        </button>
                        <button type="submit" className='w-1/6 px-2 py-2 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-bold text-xl capitalize bg-green-600 flex gap-1'
                            onClick={() => setIsOpen(false)}
                        >
                            save
                        </button>
                    </div>

                </form>
            </div>
        </section>
  )
}
