import React, { useState, useEffect } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Dialog, FormControl, ListItemIcon, ListItemText, MenuItem, Select, TextField } from "@mui/material";
import Checkbox from '@mui/material/Checkbox';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const Options = [
    { id: 1, value: 'option1', label: 'label 1' },
    { id: 2, value: 'option2', label: 'label 2' },
    { id: 3, value: 'option3', label: 'label 3' },
    { id: 4, value: 'option4', label: 'label 4' },
    { id: 5, value: 'option5', label: 'label 5' },
]

export default function AddHospitalListForm({ isOpen, setIsOpen }: any) {
    const [formData, setFormData] = useState({
        HospitalName: '',
        email: '',
        mobileno: '',
        Location: '',
        cenumber: '',
        municipalitynum: '',
        DoctorInEmergency: '',
        EmergencyContactNo: '',
        Address1: '',
        Address2: '',
        Country: [],
        State: [],
        City: [],
        Pincode: '',
        BLSbasefare: '',
        BLSperKMfareslab1: '',
        BLSperKMfareslab2: '',
        BLSoxygenperKM: '',
        ALSbasefare: '',
        ALSperKMfareslab1: '',
        ALSperKMfareslab2: '',
        ALSoxygenperKM: '',
        CovidPPEkitCost: '',
        HospitalType: [],
        AvailableService: [],
        Department: []
    });
    const OptionsValue = Options.map((item) => item.value)
    const OptionsLabel = Options.map((item) => item.label)
    const [selectValue, setselectValue] = useState<any>([])
    const [selectLabel, setselectLabel] = useState<any>([])
    console.log(selectValue, 'selectValue')
    const isAllSelected = Options.length > 0 && selectValue.length === Options.length

    
    const handleFieldValue = (e: any) => {
        const { name, value } = e.target;
        if (name === 'HospitalType' && value.includes('all')) {
            setFormData({ ...formData, [name]: isAllSelected ? [] : Options.map(option => option.value) });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleValue = (e: any) => {
        const value = e.target.value

        if (value.includes('all')) {
            setselectValue(
                (selectValue && selectValue.length) === (Options && Options.length)
                    ? []
                    : OptionsValue
            );
            setselectLabel(
                (selectValue && selectValue.length) === (Options && Options.length)
                    ? []
                    : OptionsLabel
            );
            return;
        }
        setselectValue(value);
        setselectLabel(value.map((OptionsValue: any) => {
            const option = Options.find((item) => item.value === OptionsValue)
            return option ? option.label : ''
        }))
    }


    useEffect(() => {
        const multiSelectElement = document.querySelector('#multi-select');
        if (multiSelectElement) {
            if (Array.isArray(selectLabel) && selectLabel.length > 0) {
                multiSelectElement.innerHTML = selectLabel.join(' ');
            } else if (!Array.isArray(selectLabel)) {
                multiSelectElement.innerHTML = selectLabel;
            } else {
                multiSelectElement.innerHTML = '';
            }
        }
    }, [selectLabel]);



    return (
        <Dialog className=''
            fullWidth
            maxWidth={"xl"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full '>
                <div className='flex justify-between m-1'>
                    <p className='text-gray-500 text-sm font-bold'>Add Hospital</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour text-sm m-1' />
                        <p className='text-gray-500 text-sm font-bold'>/Hospital/Add-Hospital</p>
                    </span>
                </div>


                <div className='w-full'>
                    <FormControl className='w-full p-6 grid grid-cols-3 gap-4 relative '>
                        {/* Close button to cancel the form */}

                        <button
                            className='absolute top-0 right-0'
                            onClick={() => setIsOpen(false)}
                        >
                            <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                        </button>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%]  flex text-xs font-semibold capitalize'>Hospital Name:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="HospitalName"
                                name="HospitalName"
                                label="Enter Your Hospital Name " 
                                value={formData.HospitalName}
                                onChange={handleFieldValue}/>
                                
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Email:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="email"
                                name="email"
                                label="Enter Your Email " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%]  flex font-semibold text-xs capitalize'>Mobile Number:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="mobileno"
                                name="mobileno"
                                label="Enter Your Mobile Number " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Location (Lat.,Lon.):
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="Location"
                                name="Location"
                                label="Enter Your Location (Latitude,Longitude) " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%]  flex text-xs font-semibold capitalize'>CE_Number:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="cenumber"
                                name="cenumber"
                                label="Enter Your CE_Number " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%]  flex font-semibold text-xs capitalize'>Municipality Number:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="municipalitynum"
                                name="municipalitynum"
                                label="Enter Your Municipality Number " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Doctor In Emergency:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="DoctorInEmergency"
                                name="DoctorInEmergency"
                                label="Enter Your Doctor Name " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Emergency Contact No:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="EmergencyContactNo"
                                name="EmergencyContactNo"
                                label="Enter Your Emergency Contact No" />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>Address 1:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="Address1"
                                name="Address1"
                                label="Enter Your Address 1 " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>Address 2:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="Address2"
                                name="Address2"
                                label="Enter Your Address 2 " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%]  flex text-xs font-semibold capitalize'>Country:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select className='w-full'>

                            </Select>
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%]  flex text-xs font-semibold capitalize'>State :
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select className='w-full'>

                            </Select>
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>City :
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select className='w-full'>

                            </Select>
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>Pincode :
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="Pincode "
                                name="Pincode "
                                label="Enter Your Pincode  " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>BLS base fare:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="BLSbasefare"
                                name="BLSbasefare"
                                label="Enter Your BLS base fare " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>BLS per KM fare slab1:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="BLSperKMfareslab1"
                                name="BLSperKMfareslab1"
                                label="Enter Your BLS per KM fare slab1 " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>BLS per KM fare slab2:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="BLSperKMfareslab2"
                                name="BLSperKMfareslab2"
                                label="Enter Your BLS per KM fare slab2 " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>BLS oxygen per KM:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="BLS oxygen per KM"
                                name="BLS oxygen per KM"
                                label="Enter Your  BLS oxygen per KM" />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>ALS base fare:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="ALS base fare"
                                name="ALS base fare"
                                label="Enter Your ALS base fare " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>ALS per KM fare slab1:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="ALS per KM fare slab1"
                                name="ALS per KM fare slab1"
                                label="Enter Your  ALS per KM fare slab1" />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs  flex font-semibold capitalize'>ALS per KM fare slab2:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="ALS per KM fare slab2"
                                name="ALS per KM fare slab2"
                                label="Enter Your ALS per KM fare slab2 " />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>ALS oxygen per KM:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="ALS oxygen per KM"
                                name="ALS oxygen per KM"
                                label="Enter Your  ALS oxygen per KM" />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs flex font-semibold capitalize'>Covid PPE kit Cost:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <TextField className='text-sm'
                                fullWidth
                                id="Covid PPE kit Cost"
                                name="Covid PPE kit Cost"
                                label="Enter Your  Covid PPE kit Cost" />
                        </div>
                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs font-semibold flex capitalize'>Hospital type:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select value={selectValue} multiple
                                id='multi-select'
                                className='w-full'
                                onChange={handleValue}
                                renderValue={(selected) => { return selected.join(''); }}>
                                <MenuItem value='all'>
                                    <ListItemIcon>
                                        <Checkbox checked={isAllSelected}></Checkbox>
                                    </ListItemIcon>
                                    <ListItemText primary='Select All'></ListItemText>
                                </MenuItem>
                                {Options.map((options) => (
                                    <MenuItem value={options.value} key={options.id}>
                                        <ListItemIcon>
                                            <Checkbox name="select-checkbox"
                                                checked={selectValue.includes(options.value)}></Checkbox>
                                        </ListItemIcon>
                                        <ListItemText primary={options.label}></ListItemText>
                                    </MenuItem>
                                ))}

                            </Select>
                        </div>


                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs font-semibold flex capitalize'>Available Service:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select className='w-full'>

                            </Select>
                        </div>

                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-xs font-semibold flex capitalize'>Department :
                                <p className='text-bgColour'>*</p>
                            </label>
                            <Select className='w-full'>

                            </Select>
                        </div>
                    </FormControl>
                    <div className='w-full flex justify-center items-center gap-6 mb-3'>
                        <button type="submit" className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-cyan-600 flex gap-1'
                        >
                            Add Hospital
                        </button>
                        <button type="button" className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-red-600 flex gap-1'
                            onClick={() => setIsOpen(false)}
                        >
                            cancel
                        </button>
                    </div>
                </div>
            </section>
        </Dialog>
    )
}
