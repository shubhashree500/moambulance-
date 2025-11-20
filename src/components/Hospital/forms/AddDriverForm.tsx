import React from 'react'
import HomeIcon from '@mui/icons-material/Home';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Dialog, TextField } from "@mui/material";
import Checkbox from '@mui/material/Checkbox';
import CloseIcon from '@mui/icons-material/Close';


const validationSchema = Yup.object({
    fullName: Yup.string().required('Full Name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    mobileNo: Yup.string().required('Mobile No is required'),
    aadhaarNo: Yup.string()
        .matches(/^\d{12}$/, 'Aadhaar No should be 12 digits')
        .required('Aadhaar No is required'),
    assignAmbulance: Yup.string().required('Assign Ambulance is required'),
    drivingLicenseNo: Yup.string().required('Driving License No is required'),
    active: Yup.boolean().required('Active field is required'),
    profileImage: Yup.string().required('Profile Image is required'),
    drivingLicenseImage: Yup.string().required('Driving License Image is required'),
    aadharFrontImage: Yup.string().required('Aadhar Front Image is required'),
    aadharBackImage: Yup.string().required('Aadhar Back Image is required'),
});

export default function AddDriverForm({ isOpen, setIsOpen }: any) {



    const formik = useFormik({
        initialValues: {
            fullName: '',
            email: '',
            mobileNo: '',
            aadhaarNo: '',
            assignAmbulance: '',
            drivingLicenseNo: '',
            active: false, // Initial value for the "Active" checkbox
            profileImage: null, // File
            drivingLicenseImage: null, // File
            aadharFrontImage: null, // File
            aadharBackImage: null, // File

        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            // Handle form submission here
            console.log(values);
        },
    });

    console.log(isOpen)

    return (
        <Dialog
            fullWidth
            maxWidth={"xl"}
            open={isOpen}
            onClose={() => setIsOpen(false)}
        >
            <section className='w-full h-full '>
                <div className='flex justify-between m-1'>
                    <p className='text-gray-500 text-xl font-bold'>Add Driver</p>
                    <span className='flex '>
                        <HomeIcon className='text-bgColour m-1' />
                        <p className='text-gray-500 text-xl font-bold'>/ driver/ add-driver</p>
                    </span>
                </div>


                <div className='w-full'>
                    <form className='w-full p-6 flex flex-col items-center justify-center gap-2 relative ' onSubmit={formik.handleSubmit}>
                        {/* Close button to cancel the form */}
                      
                        <button
                            className='absolute top-0 right-0'
                            onClick={() => setIsOpen(false)}
                        >
                            <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2'/>
                        </button>
                       
                    
                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] flex text-lg font-semibold '>Full Name:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <TextField className=''
                                fullWidth
                                id="fullName"
                                name="fullName"
                                label=" Enter your Full Name"
                                value={formik.values.fullName}
                                onChange={formik.handleChange}
                                error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                                helperText={formik.touched.fullName && formik.errors.fullName}
                            />
                        </div>


                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-lg flex font-semibold '>Email:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <TextField
                                fullWidth
                                id="email"
                                name="email"
                                label="Enter your Email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                            />
                        </div>

                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-lg flex font-semibold '>Mobile No:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <TextField
                                fullWidth
                                id="mobileNo"
                                name="mobileNo"
                                label="Enter your Mobile No"
                                value={formik.values.mobileNo}
                                onChange={formik.handleChange}
                                error={formik.touched.mobileNo && Boolean(formik.errors.mobileNo)}
                                helperText={formik.touched.mobileNo && formik.errors.mobileNo}
                            /></div>

                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] flex text-lg font-semibold '>Aadhaar No:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <TextField
                                fullWidth
                                id="aadhaarNo"
                                name="aadhaarNo"
                                label=" Enter your Aadhaar No"
                                value={formik.values.aadhaarNo}
                                onChange={formik.handleChange}
                                error={formik.touched.aadhaarNo && Boolean(formik.errors.aadhaarNo)}
                                helperText={formik.touched.aadhaarNo && formik.errors.aadhaarNo}
                            /></div>

                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] text-lg flex font-semibold '>Assign Ambulance:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <TextField
                                fullWidth
                                id="assignAmbulance"
                                name="assignAmbulance"
                                label="Enter your Assign Ambulance"
                                value={formik.values.assignAmbulance}
                                onChange={formik.handleChange}
                                error={formik.touched.assignAmbulance && Boolean(formik.errors.assignAmbulance)}
                                helperText={formik.touched.assignAmbulance && formik.errors.assignAmbulance}
                            />
                        </div>

                        <div className='w-full flex justify-between'>
                            <label className='w-[20%] flex text-lg font-semibold '>Driving License No:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <TextField
                                fullWidth
                                id="drivingLicenseNo"
                                name="drivingLicenseNo"
                                label="Enter your Driving License No"
                                value={formik.values.drivingLicenseNo}
                                onChange={formik.handleChange}
                                error={formik.touched.drivingLicenseNo && Boolean(formik.errors.drivingLicenseNo)}
                                helperText={formik.touched.drivingLicenseNo && formik.errors.drivingLicenseNo}
                            />
                        </div>

                        <div className='w-full flex m-2'>
                            <label className='w-[20%]  flex text-lg font-semibold ' >Active:
                            <p className='text-bgColour'>
                                *
                            </p></label>
                            <Checkbox className='justify-start items-start'
                                id="active"
                                name="active"
                                checked={formik.values.active}
                                onChange={formik.handleChange}
                            // required
                            // onError={formik.touched.active && Boolean(formik.errors.active)}
                            />
                        </div>

                        <div className='w-full flex flex-col gap-4'>

                            <div className='w-full flex justify-between'>
                                {/* Profile Image Upload */}
                                <label className=' flex w-[20%] text-lg font-semibold ' >Upload Profile Image:
                                <p className='text-bgColour'>
                                *
                            </p></label>
                                <span className='flex flex-col'>
                                    <input
                                        type="file"
                                        id="profileImage"
                                        name="profileImage"
                                        accept="image/*"
                                        onChange={(event) => {
                                            formik.setFieldValue('profileImage', event.currentTarget.files as any[0]);
                                        }}
                                    />
                                    {formik.errors.profileImage && formik.touched.profileImage && (
                                        <div style={{ color: 'red' }}>{formik.errors.profileImage}</div>
                                    )}
                                </span>

                                {/* Driving License Image Upload */}
                                <label className='flex w-[20%] text-lg font-semibold ' >Upload Driving License:
                                <p className='text-bgColour'>
                                *
                            </p> </label>
                                <span className='flex flex-col'>
                                    <input
                                        type="file"
                                        id="drivingLicenseImage"
                                        name="drivingLicenseImage"
                                        accept="image/*"
                                        onChange={(event) => {
                                            formik.setFieldValue('drivingLicenseImage', event.currentTarget.files as any[0]);
                                        }}
                                    />
                                    {formik.errors.drivingLicenseImage && formik.touched.drivingLicenseImage && (
                                        <div style={{ color: 'red' }}>{formik.errors.drivingLicenseImage}</div>
                                    )}
                                </span>

                            </div>

                            <div className='w-full flex justify-between'>
                                {/* Aadhar Front Image Upload */}
                                <label className='w-[20%] text-lg font-semibold flex' >Upload Aadhaar Front side:
                                <p className='text-bgColour'>
                                *
                            </p></label>
                                <span className='flex flex-col'>
                                    <input
                                        type="file"
                                        id="aadharFrontImage"
                                        name="aadharFrontImage"
                                        accept="image/*"
                                        onChange={(event) => {
                                            formik.setFieldValue('aadharFrontImage', event.currentTarget.files as any[0]);
                                        }}
                                    />
                                    {formik.errors.aadharFrontImage && formik.touched.aadharFrontImage && (
                                        <div style={{ color: 'red' }}>{formik.errors.aadharFrontImage}</div>
                                    )}
                                </span>

                                {/* Aadhar Back Image Upload */}
                                <label className='w-[20%] text-lg font-semibold flex ' >Upload Aadhaar Back side:
                                <p className='text-bgColour'>
                                *
                            </p></label>
                                <span className='flex flex-col'>
                                    <input
                                        type="file"
                                        id="aadharBackImage"
                                        name="aadharBackImage"
                                        accept="image/*"
                                        onChange={(event) => {
                                            formik.setFieldValue('aadharBackImage', event.currentTarget.files as any[0]);
                                        }}
                                    />
                                    {formik.errors.aadharBackImage && formik.touched.aadharBackImage && (
                                        <div style={{ color: 'red' }}>{formik.errors.aadharBackImage}</div>
                                    )}

                                </span>

                            </div>
                        </div>
                        <div className='w-full flex justify-center items-center gap-6 mt-8'>
                            <button type="submit" className=' px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-bold text-xl capitalize bg-cyan-600 flex gap-1'>
                                Save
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
