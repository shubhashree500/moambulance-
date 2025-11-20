import React, { useState } from 'react';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';
import { Dialog, FormControl, ListItemIcon, ListItemText, MenuItem, Select, TextField } from "@mui/material";

export default function AddAmbulanceTypeForm({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        ambulanceType: '',
        baseFare: '',
        perKmChargeSlab1: '',
        perKmChargeSlab2: '',
        oxygenPerKm: '',
        covidPPEKit: '',
    });

    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        // Handle form submission here, you can send the formData to your backend or perform any necessary action.
        // console.log(formData);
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
                    <p className='text-gray-500 text-sm font-bold'>Add Ambulance Type</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour text-sm m-1' />
                        <p className='text-gray-500 text-sm font-bold'>/ambulance-type/add-ambulance-type</p>
                    </span>
                </div>

                <form onSubmit={handleSubmit} className='w-full p-6 grid grid-cols-2 gap-4 relative '>
                    <button
                        className='absolute top-0 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                    </button>

                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Ambulance Type:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="ambulanceType"
                            label="Enter Ambulance Type"
                            value={formData.ambulanceType}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                        />
                    </div>


                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Base fare:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="baseFare"
                            label="Base fare"
                            value={formData.baseFare}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"

                        />
                    </div>


                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Per KM Charge Slab1:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="perKmChargeSlab1"
                            label="Per KM Charge Slab1"
                            value={formData.perKmChargeSlab1}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"

                        />
                    </div>


                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Per KM Charge Slab2:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="perKmChargeSlab2"
                            label="Per KM Charge Slab2"
                            value={formData.perKmChargeSlab2}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"

                        />
                    </div>


                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Oxygen Per KM:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="oxygenPerKm"
                            label="Oxygen Per KM "
                            value={formData.oxygenPerKm}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"

                        />
                    </div>


                    <div className='w-full flex justify-start center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Covid PPE Kit:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="covidPPEKit"
                            label="Covid PPE Kit "
                            value={formData.covidPPEKit}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"

                        />
                    </div>


                    <div className='w-full flex justify-start center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Image:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            name="image"
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </form>

            </section>
            <div className='w-full flex justify-center items-center gap-6 mb-3'>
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

        </Dialog>


    )

}
