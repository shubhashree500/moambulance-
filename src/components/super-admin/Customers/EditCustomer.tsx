import React, { useState, useEffect } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Dialog, FormControl, TextField, Button, Radio, RadioGroup, FormControlLabel, Select, MenuItem } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

interface FormData {
    // Define the shape of your formData including the 'image' property
    firstname: string;
    lastname: string;
    countrycode: string;
    email: string;
    latitude: string;
    longitude: string;
    currentaddress: string;
    status: string;
    image: File | null; // Use 'File' type for image property
}

export default function EditCustomer({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        countrycode: '+91',
        email: '',
        latitude: '',
        longitude: '',
        currentaddress: '',
        status: 'Active',
        image: null, // Initial value for 'image'
    });

     // Handle form input changes and update the formData object
     const handleFormChange = (event:any) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleImageChange = (event:any) => {
        const imageFile = event.target.files[0];
        setFormData({
            ...formData,
            image: imageFile,
        });
    };

    return (
        <Dialog
            fullWidth
            maxWidth={"sm"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full'>
                <div className='flex justify-between m-1'>
                    <p className='text-gray-500 text-sm font-bold'>Edit Customer</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour text-sm m-1' />
                        <p className='text-gray-500 text-sm font-bold'>/Customers/Edit-Customer</p>
                    </span>
                </div>

                <div className='w-full'>
                    <FormControl className='w-full p-6 grid  gap-2 relative '>
                        <button className='absolute top-0 right-0' onClick={() => setIsOpen(false)} >
                            <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                        </button>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>First Name:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="firstname"
                                name="firstname"
                                label="Enter Your First Name"
                                value={formData.firstname}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Last Name:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="lastname"
                                name="lastname"
                                label="Enter Your Last Name"
                                value={formData.lastname}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Country Code:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="countrycode"
                                name="countrycode"
                                label="Enter Your country code"
                                value={formData.countrycode}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Email:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="email"
                                name="email"
                                label="Enter Your email"
                                value={formData.email}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Latitude:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="latitude"
                                name="latitude"
                                label="Enter Latitude "
                                value={formData.latitude}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Longitude:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="longitude"
                                name="longitude"
                                label="Enter Longitude "
                                value={formData.longitude}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Current Address:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="currentaddress"
                                name="currentaddress"
                                label="Enter Current Address "
                                value={formData.currentaddress}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Status:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="status"
                                name="status"
                                label="Enter Current Status "
                                value={formData.status}
                                onChange={handleFormChange}
                            />
                        </div>
                        <div className='w-full flex justify-start center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Image:</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </div>


                        <div className='w-full flex justify-center items-center gap-6 mb-3'>
                            <button
                                type="submit"
                                className='px-1 py-1 rounded-md justify-between items-center active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'
                            >
                                save
                            </button>
                            <button
                                type="submit"
                                className='px-1 py-1 rounded-md justify-between items-center active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-bgColour flex gap-1' 
                                onClick={()=>{
                                    setIsOpen(false)
                                  }}
                            >
                                cancel
                            </button>
                        </div>
                    </FormControl>
                </div>
            </section>
        </Dialog>
    )
}
