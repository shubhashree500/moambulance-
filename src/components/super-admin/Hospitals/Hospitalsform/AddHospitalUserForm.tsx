import React, { useState, useEffect } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Dialog, FormControl, TextField, Button, Radio, RadioGroup, FormControlLabel, Select, MenuItem } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const Options = [
    { id: 1, value: 'option1', label: 'label 1' },
    { id: 2, value: 'option2', label: 'label 2' },
    { id: 3, value: 'option3', label: 'label 3' },
    { id: 4, value: 'option4', label: 'label 4' },
    { id: 5, value: 'option5', label: 'label 5' },
];
const Role = [
    { id: 1, value: 'superuser ', label: 'Super User' },
    { id: 2, value: 'user', label: 'User' },
    { id: 3, value: 'kiosks', label: 'Kiosks' },
    { id: 4, value: 'mhu', label: 'MHU' },
    
];

export default function AddHospitalUserForm({ isOpen, setIsOpen }: any) {
    const [selectValue, setSelectValue] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState(''); 
    const isSelectEmpty = selectValue === '';

    const handleValue = (e: any) => {
        setSelectValue(e.target.value);
    }
    const handleRoleChange = (e: any) => {
        setSelectedRole(e.target.value);
    }

    const handleSaveClick = () => {
          // Clear the text fields
          setUsername('');
          setPassword('');
        setIsOpen(false);
        // onBackClick();
    }

    return (
        <Dialog
            fullWidth
            maxWidth={"sm"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full'>
                <div className='flex center m-1'>
                    <p className='text-gray-500 text-lg font-bold'>Hospital User Form</p>
                    <button
                        className='absolute top-0 right-0'
                        onClick={() => setIsOpen(false)}
                    >
                        <CloseIcon className='!text-bgColour !text-4xl absolute right-2' />
                    </button>
                </div>

                <div className='w-full'>
                    <FormControl className='w-full p-6 grid  gap-4 relative '>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs font-semibold flex capitalize'>Hospital:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select
                                value={selectValue}
                                className='w-full'
                                onChange={handleValue}
                            >
                                <MenuItem value=''>
                                    Select an option
                                </MenuItem>
                                {Options.map((option) => (
                                    <MenuItem value={option.value} key={option.id}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </div>

                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Username:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="Username"
                                name="Username"
                                label="Enter Your Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                          
                            />
                        </div>

                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] flex text-xs font-semibold capitalize'>Password:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField
                                className='text-sm'
                                fullWidth
                                id="Password"
                                name="Password"
                                label="Enter Your Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                         
                            />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs font-semibold flex capitalize'>Role:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <RadioGroup 
                                name="role"
                                value={selectValue}
                                onChange={handleValue}
                                row // Display radio buttons horizontally
                            >
                                {Role.map((option) => (
                                    <FormControlLabel
                                        key={option.id}
                                        value={option.value}
                                        control={<Radio color="primary" />} // Customize radio button appearance
                                        label={option.label}
                                    />
                                ))}
                            </RadioGroup>
                            </div>
                  


                        <div className='w-full flex justify-center items-center gap-6 mb-3'>
                            <button
                                type="submit"
                                className='px-2 py-2 rounded-md justify-between items-center active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'
                                onClick={handleSaveClick}
                                
                                >
                                save
                            </button>
                        </div>
                    </FormControl>
                </div>
            </section>
        </Dialog>
    );
}
