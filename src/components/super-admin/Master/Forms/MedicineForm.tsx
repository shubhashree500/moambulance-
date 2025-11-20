import React, { useState } from 'react';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';
import { Checkbox, Dialog, FormControl, FormControlLabel, ListItemIcon, ListItemText, MenuItem, Select, TextField } from "@mui/material";

export default function MedicineForm({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState()

    const [isStatusChecked, setIsStatusChecked] = useState(false); // State for status checkbox
    const [isPrescribedChecked, setIsPrescribedChecked] = useState(false); // State for prescribed checkbox


    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        // Update the formData state with the new value
        setFormData(formData);
    };

    const handleStatusChange = () => {
        setIsStatusChecked(!isStatusChecked);
    };

    const handlePrescribedChange = () => {
        setIsPrescribedChecked(!isPrescribedChecked);
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        // Handle form submission here, you can send the formData to your backend or perform any necessary action.
        // console.log(formData);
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
                    <p className='text-gray-500 text-sm font-bold'>Medicine Form</p>
                </div>

                <form onSubmit={handleSubmit} className='w-full p-6 gap-4 relative '>
                    <button
                        className='absolute top-0 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                    </button>

                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Medicine Name:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="MedicineName"
                            label="Enter Medicine Name"
                            value={formData}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                        />
                    </div>
                    <div className='justify-center gap-10 items-center flex'>
                        {/* Status Checkbox */}
                        <FormControlLabel
                            control={<Checkbox
                                checked={isStatusChecked}
                                onChange={handleStatusChange}
                                name="status"
                            />}
                            label="Status"
                        />

                        {/* Prescribed Checkbox */}
                        <FormControlLabel
                            control={<Checkbox
                                checked={isPrescribedChecked}
                                onChange={handlePrescribedChange}
                                name="prescribed"
                            />}
                            label="Prescribed"
                        />

                    </div>

                </form>

            </section>
            <div className='w-full flex justify-center items-center gap-6 mb-3'>
                <Button type="submit" variant="contained"
                    className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'>Add</Button>
                <Button type="submit" variant="contained"
                    className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-red-600 flex gap-1'
                    onClick={() => setIsOpen(false)}>
                    cancel
                </Button>
            </div>

        </Dialog>
    )
}
