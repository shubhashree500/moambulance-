import React, { useState } from 'react';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';
import { Checkbox, Dialog, FormControl, Radio, RadioGroup, FormControlLabel, ListItemIcon, ListItemText, MenuItem, Select, TextField } from "@mui/material";


export default function AddIOTcompanies({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        ComapanyName: '',
        CustomizedPrice: '', // Add a state variable for customised price
    });
    const [customizable, setCustomizable] = useState("Yes"); // Default value is "Yes"
    const [imageFile, setImageFile] = useState(null);

    const [isStatusChecked, setIsStatusChecked] = useState(false); // State for status checkbox
    const [isPrescribedChecked, setIsPrescribedChecked] = useState(false); // State for prescribed checkbox

    const handleCustomizableChange = (e: any) => {
        setCustomizable(e.target.value);
    };


    const handleImageChange = (e: any) => {
        const file = e.target.files[0];
        setImageFile(file);
    };


    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        // Update the formData state with the new value
        setFormData(formData);
    };

    const handleStatusChange = () => {
        setIsStatusChecked(!isStatusChecked);
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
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
                    <p className='text-gray-500 text-sm font-bold'>Add IOT Company</p>
                </div>

                <form onSubmit={handleSubmit} className='w-full p-6 gap-4 relative '>
                    <button
                        className='absolute top-0 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                    </button>

                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Name:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="ComapanyName"
                            label="Enter Company Name"
                            value={formData.ComapanyName}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                        />
                    </div>
                    <div className='w-full flex justify-between center'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Customized Price:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <TextField
                            name="CustomizedPrice"
                            label="Enter Customized Price in percentage"
                            value={formData.CustomizedPrice}
                            onChange={handleInputChange}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                        />
                    </div>
                    <div className='justify-start gap-10 items-center flex'>
                        <label className='w-[20%] text-xs  flex font-semibold capitalize'>Customizable:
                            <p className='text-bgColour'>*</p>
                        </label>
                        <RadioGroup
                            name="customizable"
                            value={customizable}
                            onChange={handleCustomizableChange}
                            row
                        >
                            <FormControlLabel
                                value="Yes"
                                control={<Radio />}
                                label="Yes"
                            />
                            <FormControlLabel
                                value="No"
                                control={<Radio />}
                                label="No"
                            />
                        </RadioGroup>
                    </div>
                    <div className='flex flex-col'>
                        <FormControlLabel
                            // className='center'
                            control={<Checkbox
                                checked={isStatusChecked}
                                onChange={handleStatusChange}
                                name="Status"
                            />}
                            label="Status"
                        />

                        <input

                            type="file"
                            accept="image/*" // Specify the accepted file types (in this case, images)
                            onChange={handleImageChange}
                        />
                    </div>


                </form>

            </section>
            <div className='w-full flex justify-center items-center gap-6 mb-3'>
                <Button type="submit" variant="contained"
                    className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'>save</Button>
                <Button type="submit" variant="contained"
                    className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-red-600 flex gap-1'
                    onClick={() => setIsOpen(false)}>
                    cancel
                </Button>
            </div>

        </Dialog>
    )
}
