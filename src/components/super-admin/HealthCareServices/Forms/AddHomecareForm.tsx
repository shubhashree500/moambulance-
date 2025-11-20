import React, { useState } from 'react';
import { TextField, Button, Grid, Dialog, MenuItem, Container, FormControl, InputLabel, Select } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';


const countries = ['Country 1', 'Country 2', 'Country 3']; // Replace with your list of countries
const states = ['State 1', 'State 2', 'State 3']; // Replace with your list of states
const cities = ['City 1', 'City 2', 'City 3']; // Replace with your list of cities
const status = ['New', 'In Progress', 'Completed']; 


export default function AddHomecareForm({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        customerName: '',
        email: '',
        mobileNumber: '',
        addressLane1: '',
        addressLane2: '',
        country: '',
        state: '',
        city: '',
        pincode: '',
        preferredDate: '',
        appointmentTime: '',
        appointmentEndTime: '',
        serviceType: '',
        status: '',
        prescription: null,
    });

    const handlePrescriptionUpload = (event: any) => {
        const file = event.target.files[0];
        setFormData({
            ...formData,
            prescription: file,
        });
    };

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        // Handle form submission here
    };
    return (
        <Dialog className=''
            fullWidth
            maxWidth={"lg"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full '>
                <div className='flex justify-between m-1'>
                    <p className='text-gray-500 text-sm font-bold'>Add HomeCare</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour text-sm m-1' />
                        <p className='text-gray-500 text-sm font-bold'>/homecare/add-homecare</p>
                    </span>
                </div>
                <form onSubmit={handleSubmit} className='w-full p-6 gap-4 relative '>
                <button
                        className='absolute top-0 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                    </button>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Customer Name:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="customerName"
                                    label="Enter Customer Name"
                                    value={formData.customerName}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Email:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="email"
                                    label="Enter Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Mobile Number:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="mobileNumber"
                                    label="Enter Mobile Number"
                                    value={formData.mobileNumber}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Address Lane-1:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="addressLane1"
                                    label="Enter Address Lane-1"
                                    value={formData.addressLane1}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Address Lane-2:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="addressLane2"
                                    label="Enter Address Lane-2"
                                    value={formData.addressLane2}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Country:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <Select
                                    name="country"
                                    label="Enter Country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                >
                                    {countries.map((country, index) => (
                                        <MenuItem key={index} value={country}>
                                            {country}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>State:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <Select
                                    name="state"
                                    label="Enter State"
                                    value={formData.state}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                >
                                    {states.map((state, index) => (
                                        <MenuItem key={index} value={state}>
                                            {state}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>City:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <Select
                                    name="city"
                                    label="Enter City"
                                    value={formData.city}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                >
                                    {cities.map((city, index) => (
                                        <MenuItem key={index} value={city}>
                                            {city}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Pincode:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="pincode"
                                    label="Enter Pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Preferred Date:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    fullWidth
                                    name="preferredDate"
                                    label="Preferred Date"
                                    type="date"
                                    value={formData.preferredDate}
                                    onChange={handleChange}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Appointment Time:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="appointmentTime"
                                    label="Enter Appointment Time"
                                    value={formData.appointmentTime}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Appointment End Time:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <TextField
                                    name="appointmentEndTime"
                                    label="Enter Appointment End Time"
                                    value={formData.appointmentEndTime}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                />
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Service Type:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <Select
                                    name="Status"
                                    label="Enter Status"
                                    value={formData.country}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                >
                                    {status.map((status, index) => (
                                        <MenuItem key={index} value={status}>
                                            {status}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </div>
                        </Grid>

                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Status:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <Select
                                    name="Status"
                                    label="Enter Status"
                                    value={formData.country}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                >
                                    {status.map((status, index) => (
                                        <MenuItem key={index} value={status}>
                                            {status}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </div>
                        </Grid>

                        <Grid item xs={12}>
                            <div className='w-full flex justify-start center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Upload Prescription:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <input
                                    type="file"
                                    name="prescription"
                                    accept=".pdf, .doc, .docx, .jpg, .jpeg, .png"
                                    onChange={handlePrescriptionUpload}
                                />
                            </div>
                        </Grid>

                    </Grid>
                    <div className='w-full flex justify-center items-center m-4 gap-6 mb-3'>
                        <Button type="submit" variant="contained"
                            className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'>
                            save
                        </Button>
                        <Button type="submit" variant="contained"
                            className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-red-600 flex gap-1'
                            onClick={() => setIsOpen(false)}>
                            cancel
                        </Button>
                    </div>

                </form>

            </section>
        </Dialog>
    )
}
