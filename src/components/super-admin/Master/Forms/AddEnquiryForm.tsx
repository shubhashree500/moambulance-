import React, { useState } from 'react';
import { TextField, Radio, RadioGroup, FormControlLabel, FormLabel, FormControl, FormGroup, Checkbox, Button, Container, Dialog } from '@mui/material';
import Box from '@mui/material/Box';
import CloseIcon from '@mui/icons-material/Close';



export default function AddEnquiryForm({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        age: '',
        locality: '',
        purpose: '',
        sex: '', // Default value for radio buttons
        source: '', // Default value for radio buttons
        details: '',
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        // Handle form submission here
        console.log(formData); // You can replace this with your submission logic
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
                    <p className='text-cyan-600 text-lg font-bold'>Enquiry Form</p>
                </div>
                <button
                        className='absolute top-3 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                    </button>
                <form onSubmit={handleSubmit}>
                    <Box m={2}>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Name:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                label="Enter Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                fullWidth
                                required
                            />
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Phone:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                label="Enter Phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                fullWidth
                                required
                            />
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Age:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                label="Enter Age"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                fullWidth
                                required
                            />
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Locality:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                label="Enter Locality"
                                name="locality"
                                value={formData.locality}
                                onChange={handleChange}
                                fullWidth
                                required
                            />
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Purpose:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                label="Enter Purpose"
                                name="purpose"
                                value={formData.purpose}
                                onChange={handleChange}
                                fullWidth
                                required
                            />
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-start center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Sex:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <FormControl component="fieldset">
                                {/* <FormLabel component="legend">:</FormLabel> */}
                                <RadioGroup row name="sex" value={formData.sex} onChange={handleChange}>
                                    <FormControlLabel value="Male" control={<Radio />} label="Male" />
                                    <FormControlLabel value="Female" control={<Radio />} label="Female" />
                                    <FormControlLabel value="Transgender" control={<Radio />} label="Transgender" />
                                </RadioGroup>
                            </FormControl>
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-start center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Source:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <FormControl component="fieldset">
                                {/* <FormLabel component="legend">Source:</FormLabel> */}
                                <RadioGroup row name="source" value={formData.source} onChange={handleChange}>
                                    <FormControlLabel value="B2C" control={<Radio />} label="B2C" />
                                    <FormControlLabel value="Toll Free" control={<Radio />} label="Toll Free" />
                                    <FormControlLabel value="Social Media" control={<Radio />} label="Social Media" />
                                </RadioGroup>
                            </FormControl>
                        </div>
                    </Box>

                    <Box m={2}>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Details:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                label="Enter Details"
                                name="details"
                                value={formData.details}
                                onChange={handleChange}
                                multiline
                                fullWidth
                                rows={4}
                            />
                        </div>
                    </Box>
                    <div className='w-full flex justify-center items-center gap-6 mb-3'>
                        <Button type="submit" variant="contained"
                            className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'> Save</Button>

                    </div>
                </form>
            </section>

        </Dialog>
    )
}
