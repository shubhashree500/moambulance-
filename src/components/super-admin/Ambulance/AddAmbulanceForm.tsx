import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Dialog, FormControlLabel, Radio, RadioGroup, TextField } from "@mui/material";
import Checkbox from '@mui/material/Checkbox';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';


const Role = [
    { id: 1, value: 'admin ', label: 'Self/Admin' },
    { id: 2, value: 'hospital', label: 'Hospital' },

];


const validationSchema = Yup.object().shape({
    registrationDate: Yup.string().required("Please Provide Ambulance's Registration Date."),
    registrationNumber: Yup.string().required("Registration number is required"),
    ambulanceType: Yup.string().required("Ambulance type is required"),
});


export default function AddAmbulanceForm({ isOpen, setIsOpen }: any) {
    const [selectValue, setSelectValue] = useState('');
    const [frontImage, setFrontImage] = useState<File | null>(null);
    const [backImage, setBackImage] = useState<File | null>(null);
    const [rightImage, setRightImage] = useState<File | null>(null);
    const [leftImage, setLeftImage] = useState<File | null>(null);

    const formik = useFormik({
        initialValues: {
            registrationDate: "",
            registrationNumber: "",
            ambulanceType: "",
        },
        validationSchema,
        onSubmit: (values) => {
            // Handle form submission here
            console.log(values);
        },
    });

    const handleValue = (e: any) => {
        setSelectValue(e.target.value);
    }

    const handleFrontImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFrontImage(file);
        } else {
            // Handle the case where the file is undefined (optional)
            console.error("No file selected");
        }
    };


    const handleBackImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setBackImage(file);
        } else {
            // Handle the case where the file is undefined (optional)
            console.error("No file selected");
        }
    };

    const handleRightImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setRightImage(file);
        } else {
            // Handle the case where the file is undefined (optional)
            console.error("No file selected");
        }
    };

    const handleLeftImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setLeftImage(file);
        } else {
            // Handle the case where the file is undefined (optional)
            console.error("No file selected");
        }
    };


    return (
        <Dialog
            fullWidth
            maxWidth={"sm"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full '>
                <div className='flex justify-between m-1'>
                    <p className='text-gray-500 text-xs font-bold'>Add Ambulance</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour text-xs m-1' />
                        <p className='text-gray-500 text-xs font-bold'>/ ambulance / Add-ambulance</p>
                    </span>
                </div>


                <div className='w-full'>
                    <form className='w-full p-6 flex flex-col items-center justify-center gap-6 relative ' onSubmit={formik.handleSubmit}>
                        {/* Close button to cancel the form */}

                        <button
                            className='absolute top-0 right-0'
                            onClick={() => setIsOpen(false)}
                        >
                            <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
                        </button>


                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm flex font-semibold capitalize'>registration date:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <div className='relative' style={{ width: '80%' }}>
                                <TextField
                                    fullWidth
                                    id="registrationDate"
                                    name="registrationDate"
                                    label="dd-mm-yyyy"
                                    value={formik.values.registrationDate}
                                    onChange={formik.handleChange}
                                    error={formik.touched.registrationDate && Boolean(formik.errors.registrationDate)}
                                />
                                <div className='absolute top-0 right-3 translate-y-[50%] '>
                                    <CalendarMonthIcon />
                                </div>
                                {formik.touched.registrationDate && formik.errors.registrationDate && (
                                    <div className='text-bgColour'>{formik.errors.registrationDate}</div>)}
                            </div>
                        </div>



                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm flex font-semibold capitalize'>registration number:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <div className='relative' style={{ width: '80%' }}>
                                <TextField
                                    fullWidth
                                    id="registrationNumber"
                                    name="registrationNumber"
                                    label="Enter Your Registration number"
                                    value={formik.values.registrationNumber}
                                    onChange={formik.handleChange}
                                    error={formik.touched.registrationNumber && Boolean(formik.errors.registrationNumber)}
                                />
                                {formik.touched.registrationNumber && formik.errors.registrationNumber && (
                                    <div className='text-bgColour'>{formik.errors.registrationNumber}</div>
                                )}
                            </div>
                        </div>

                        <div className='w-full flex justify-between center'>
                            <label className='w-[20%] text-sm font-semibold flex capitalize'>Role:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <div className='start ml-5 w-full'>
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
                                </RadioGroup></div>

                        </div>


                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm flex font-semibold capitalize'>Hospital Name:
                                <p className='text-bgColour'>
                                    *
                                </p></label>
                            <div className='relative' style={{ width: '80%' }}>
                                <p className='text-black'>
                                    CARE HOSPITAL
                                </p>
                            </div>
                        </div>

                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm font-semibold flex capitalize'>ambulance type:
                                <p className='text-bgColour'>*</p>
                            </label>
                            <div className='relative' style={{ width: '80%' }}>
                                <select name="ambulanceType" id="ambulanceType" className='w-full h-14 border border-gray-400 rounded' value={formik.values.ambulanceType} onChange={formik.handleChange}>
                                    <option className='capitalize' value="">Select ambulance type</option>
                                    <option className='capitalize' value="als">ALS</option>
                                    <option className='capitalize' value="bls">BLS</option>
                                    <option className='capitalize' value="mortuary">Mortuary</option>
                                    <option className='capitalize' value="108">108</option>
                                    <option className='capitalize' value="nhai">NHAI</option>
                                    <option className='capitalize' value="instantRide">Instant Ride</option>
                                    <option className='capitalize' value="pta">PTA</option>
                                    <option className='capitalize' value="ownVehicle">Own Vehicle</option>
                                </select>
                                {formik.touched.ambulanceType && formik.errors.ambulanceType && (
                                    <div className='text-bgColour'>{formik.errors.ambulanceType}</div>
                                )}
                            </div>
                        </div>



                        {/* Front Image Upload */}
                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm flex font-semibold capitalize'>Front Image:
                                <p className='text-bgColour'>
                                    *
                                </p></label>
                            <div className='relative' style={{ width: '80%' }}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFrontImageChange}
                                />
                            </div>
                        </div>

                        {/* Back Image Upload */}
                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm font-semibold flex capitalize'>Back Image:
                                <p className='text-bgColour'>
                                    *
                                </p></label>
                            <div className='relative' style={{ width: '80%' }}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleBackImageChange}
                                />
                            </div>
                        </div>

                        {/* Right Image Upload */}
                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm font-semibold flex capitalize'>Right Image:
                                <p className='text-bgColour'>
                                    *
                                </p></label>
                            <div className='relative' style={{ width: '80%' }}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleRightImageChange}
                                />
                            </div>
                        </div>

                        {/* Left Image Upload */}
                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-sm flex font-semibold capitalize'>Left Image:
                                <p className='text-bgColour'>
                                    *
                                </p></label>
                            <div className='relative' style={{ width: '80%' }}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleLeftImageChange}
                                />
                            </div>
                        </div>

                        <div className='w-full flex justify-center items-center gap-6 mt-8'>
                            <button type="submit" className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-bold text-xl capitalize bg-cyan-600 flex gap-1'
                            // onClick={()=>{
                            //     Swal.fire({
                            //         title: 'Do you want to save the changes?',
                            //         showDenyButton: true,
                            //         showCancelButton: true,
                            //         confirmButtonText: 'Save',
                            //         denyButtonText: `Don't save`,
                            //       }).then((result:any) => {
                            //         /* Read more about isConfirmed, isDenied below */
                            //         if (result.isConfirmed) {
                            //           Swal.fire('Saved!', '', 'success')
                            //         } else if (result.isDenied) {
                            //           Swal.fire('Changes are not saved', '', 'info')
                            //         }
                            //       })
                            // }}
                            >
                                Add Ambulance
                            </button>
                            <button type="button" className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-bold text-xl capitalize bg-red-600 flex gap-1'
                                onClick={() => setIsOpen(false)}
                            >
                                cancel
                            </button>
                        </div>

                    </form>
                </div>
            </section>
        </Dialog>
    )
}
