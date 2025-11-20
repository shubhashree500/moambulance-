
import { TextField, Button, Grid, Dialog, MenuItem, Container, FormControl, InputLabel, Select } from '@mui/material';
import React, { useState } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';


const countries = ['Country 1', 'Country 2', 'Country 3']; // Replace with your country list
const states = ['State 1', 'State 2', 'State 3']; // Replace with your state list
const cities = ['City 1', 'City 2', 'City 3']; // Replace with your city list
const departments = ['Department 1', 'Department 2', 'Department 3']; // Replace with your department list


export default function AddMedicineDeliveryForm({ isOpen, setIsOpen }: any) {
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
        expectedDelivery: '',
        selectedDepartment: '',
        status: '',
        prescription: null,
    });

    const handleChange = (event: any) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handlePrescriptionUpload = (event: any) => {
        const file = event.target.files[0];
        setFormData({
            ...formData,
            prescription: file,
        });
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
                    <p className='text-gray-500 text-sm font-bold'>Add Medicine Delivery</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour text-sm m-1' />
                        <p className='text-gray-500 text-sm font-bold'>/medicine-delivery/add-medicine-delivery</p>
                    </span>
                </div>
                {/* <Container maxWidth="sm"> */}
                <form className='w-full p-6 gap-4 relative '>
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
                                    fullWidth
                                    name="customerName"
                                    label="Customer Name"
                                    value={formData.customerName}
                                    onChange={handleChange}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Email:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <TextField
                                    fullWidth
                                    name="email"
                                    label="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Mobile Number:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <TextField
                                    fullWidth
                                    name="mobileNumber"
                                    label="Mobile Number"
                                    value={formData.mobileNumber}
                                    onChange={handleChange}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Expected Delivery:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <TextField
                                    fullWidth
                                    name="expectedDelivery"
                                    label="Expected Delivery"
                                    type="date"
                                    value={formData.expectedDelivery}
                                    onChange={handleChange}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Address Lane-1:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <TextField
                                    fullWidth
                                    name="addressLane1"
                                    label="Address Lane-1"
                                    value={formData.addressLane1}
                                    onChange={handleChange}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Address Lane-2:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <TextField
                                    fullWidth
                                    name="addressLane2"
                                    label="Address Lane-2"
                                    value={formData.addressLane2}
                                    onChange={handleChange}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Country:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <FormControl fullWidth>
                                    {/* <InputLabel>Country</InputLabel> */}
                                    <Select
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                    >
                                        {countries.map((country) => (
                                            <MenuItem key={country} value={country}>
                                                {country}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>State:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <FormControl fullWidth>
                                    {/* <InputLabel>State</InputLabel> */}
                                    <Select 
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                    >
                                        {states.map((state) => (
                                            <MenuItem key={state} value={state}>
                                                {state}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>City:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <FormControl fullWidth>
                                    {/* <InputLabel>City</InputLabel> */}
                                    <Select
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                    >
                                        {cities.map((city) => (
                                            <MenuItem key={city} value={city}>
                                                {city}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Pincode:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <TextField
                                    fullWidth
                                    name="pincode"
                                    label="Pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Select Medicines:
                                    <p className='text-bgColour'>*</p>
                                </label>

                                <FormControl fullWidth>
                                    {/* <InputLabel>Select Department</InputLabel> */}
                                    <Select
                                        name="selectedDepartment"
                                        value={formData.selectedDepartment}
                                        onChange={handleChange}
                                    >
                                        {departments.map((department) => (
                                            <MenuItem key={department} value={department}>
                                                {department}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        </Grid>
                        <Grid item xs={6}>
                            <div className='w-full flex justify-between center'>
                                <label className='w-[20%] text-xs  flex font-semibold capitalize'>Status:
                                    <p className='text-bgColour'>*</p>
                                </label>
                                <FormControl fullWidth>
                                    {/* <InputLabel>Status</InputLabel> */}
                                    <Select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <MenuItem value="New">New</MenuItem>
                                        <MenuItem value="InProgress">InProgress</MenuItem>
                                        <MenuItem value="Completed">Completed</MenuItem>
                                    </Select>
                                </FormControl>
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
                {/* </Container> */}
            </section>
        </Dialog>
    )
}
