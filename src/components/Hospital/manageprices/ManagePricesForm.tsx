import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import { Dialog, TextField } from "@mui/material";
import { useRouter } from 'next/router';

export default function ManagePricesForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        blsbasefare: '',
        blsperkmfareslab1: '',
        BLSperKMfareslab2: '',
        BLSoxygenperKM: '',
        CovidPPEkitCost: '',
        ALSbasefare: '',
        ALSperKMfareslab1: '',
        ALSperKMfareslab2: '',
        ALSoxygenperKM: '',
        PlatformServiceCharge: ''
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

        <section className='w-full h-full '>
            <div className='flex justify-between m-1'>
                <p className='text-gray-500 text-xl font-bold'>Manage Prices</p>
                <span className='flex '>
                    <HomeIcon className='text-bgColour m-1' />
                    <p className='text-gray-500 text-xl font-bold'>/ hospitals / manage-prices</p>
                </span>
            </div>


            <div className='w-full'>
                <form className='w-full p-6 flex flex-col items-center justify-center gap-2 relative ' onSubmit={handleSubmit}>

                    <div className=' w-full flex gap-6'>
                        <div className='w-full flex flex-col gap-10' >
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>BLS base fare:</label>
                                <TextField className=''
                                    fullWidth
                                    name="blsbasefare"
                                    label=" Enter BLS base fare"
                                    value={formData.blsbasefare}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>BLS per KM fare slab1:</label>
                                <TextField className=''
                                    fullWidth
                                    name="blsperkmfareslab1"
                                    label="Enter BLS per KM fare slab1 "
                                    value={formData.blsperkmfareslab1}
                                    onChange={handleChange} 

                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>BLS per KM fare slab2:</label>
                                <TextField className=''
                                    fullWidth
                                    name="BLSperKMfareslab2"
                                    label=" Enter BLS per KM fare slab2"
                                    value={formData.BLSperKMfareslab2}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>BLS oxygen per KM:</label>
                                <TextField className=''
                                    fullWidth
                                    name="BLSoxygenperKM"
                                    label="Enter BLS oxygen per KM "
                                    value={formData.BLSoxygenperKM}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>Covid PPE kit Cost:</label>
                                <TextField className=''
                                    fullWidth
                                    name="CovidPPEkitCost"
                                    label="Enter Covid PPE kit Cost "
                                    value={formData.CovidPPEkitCost}
                                    onChange={handleChange} 
                                />
                            </div>
                        </div>
                        <div className='w-full flex flex-col gap-10'>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>ALS base fare:</label>
                                <TextField className=''
                                    fullWidth
                                    name="ALSbasefare"
                                    label="Enter ALS base fare"
                                    value={formData.ALSbasefare}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>ALS per KM fare slab1:</label>
                                <TextField className=''
                                    fullWidth
                                    name="ALSperKMfareslab1"
                                    label="Enter ALS per KM fare slab1"
                                    value={formData.ALSperKMfareslab1}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>ALS per KM fare slab2:</label>
                                <TextField className=''
                                    fullWidth
                                    name="ALSperKMfareslab2"
                                    label="Enter ALS per KM fare slab2"
                                    value={formData.ALSperKMfareslab2}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>ALS oxygen per KM:</label>
                                <TextField className=''
                                    fullWidth
                                    name="ALSoxygenperKM"
                                    label="Enter ALS oxygen per KM"
                                    value={formData.ALSoxygenperKM}
                                    onChange={handleChange} 
                                />
                            </div>
                            <div className='w-full flex justify-between'>
                                <label className='w-[20%] text-sm font-semibold '>Platform Service Charge(%):</label>
                                <TextField className=''
                                    fullWidth
                                    name="PlatformServiceCharge"
                                    label="Enter Platform Service Charge"
                                    value={formData.PlatformServiceCharge}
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
