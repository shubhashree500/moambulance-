import React, { useState } from 'react';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';
import { Checkbox, Dialog, FormControl, FormControlLabel, ListItemIcon, ListItemText, MenuItem, Select, TextField } from "@mui/material";
import Box from '@mui/material/Box';

export default function AddMvitalUserForm({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        ambulance: '',
        username: '',
        password: '',
        isMHUUser: false,
        selectedIOTCompany: '',
        companyDeviceIDs: '',
    });

    const handleFormSubmit = (e: any) => {
        e.preventDefault();
        // You can handle the form submission here and send the data to your server or perform any other actions.
        console.log(formData);
    };

    const handleChange = (event: any) => {
        const { name, value, type, checked } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    return (
        <Dialog className=''
            fullWidth
            maxWidth={"sm"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full '>
                <div className='flex justify-center m-1'>
                    <p className='text-gray-500 text-sm font-bold'>Mvitals user Form</p>
                </div>
                <form onSubmit={handleFormSubmit} className='w-full p-6 gap-4 relative'>
                    <button
                        className='absolute top-0 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                    </button>
                    <Box m={2}>
                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Ambulance:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="ambulance"
                            label="Ambulance"
                            variant="outlined"
                            select
                            value={formData.ambulance}
                            onChange={handleChange}
                            fullWidth
                        >
                            <MenuItem value="Select Ambulance">Select Ambulance</MenuItem>
                            <MenuItem value="Ambulance 1">Ambulance 1</MenuItem>
                            <MenuItem value="Ambulance 2">Ambulance 2</MenuItem>
                            {/* Add more ambulance options here */}
                        </TextField>
                    </div>
                    </Box>
                    
                    <Box m={2}>
                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Username:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="username"
                            label="Username"
                            variant="outlined"
                            value={formData.username}
                            onChange={handleChange}
                            fullWidth
                        />
                    </div>
                    </Box>
                    <Box m={2}>
                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Password:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="password"
                            label="Password"
                            variant="outlined"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            fullWidth
                        />
                    </div>
                    </Box>
                    <Box m={2}>
                    <div>
                        <label>
                            <input
                                type="checkbox"
                                name="isMHUUser"
                                checked={formData.isMHUUser}
                                onChange={handleChange}
                            />
                            MHU (By Selecting this user will be set as MHU user)
                        </label>
                    </div>
                    </Box>
                    <Box m={2}>
                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Select IOT Companies:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="selectedIOTCompany"
                            label="Select IOT Companies"
                            variant="outlined"
                            select
                            value={formData.selectedIOTCompany}
                            onChange={handleChange}
                            fullWidth
                        >
                            <MenuItem value="">Select IOT Companies</MenuItem>
                            <MenuItem value="Company 1">Company 1</MenuItem>
                            <MenuItem value="Company 2">Company 2</MenuItem>
                            {/* Add more company options here */}
                        </TextField>
                    </div>
                    </Box>
                    <Box m={2}>
                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Add Company Device IDs:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="companyDeviceIDs"
                            label="Add Company Device IDs"
                            variant="outlined"
                            value={formData.companyDeviceIDs}
                            onChange={handleChange}
                            fullWidth
                        />
                    </div>
                    </Box>
                    <div>
                        <div className='w-full flex justify-center items-center gap-6 mb-3'>
                            <Button type="submit" variant="contained"
                                className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'> Save</Button>

                        </div>

                    </div>
                </form>
            </section>

        </Dialog>
    )
}
