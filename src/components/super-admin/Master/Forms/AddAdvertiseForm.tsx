import React, { useState } from 'react';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import CloseIcon from '@mui/icons-material/Close';
import { Checkbox, Dialog, FormControl, FormControlLabel, ListItemIcon, ListItemText, MenuItem, Select, TextField, Radio, RadioGroup } from "@mui/material";

export default function AddAdvertiseForm({ isOpen, setIsOpen }: any) {
  const [formData, setFormData] = useState({
    link: '',
    priority: 'None',
    type: '',
    image: null,
  });

  const [isStatusChecked, setIsStatusChecked] = useState(false);
  const [isPrescribedChecked, setIsPrescribedChecked] = useState(false);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  const handlePriorityChange = (e: any) => {
    setFormData({ ...formData, priority: e.target.value });
  };

  const handleTypeChange = (e: any) => {
    setFormData({ ...formData, type: e.target.value });
  };
  const handleImageChange = (e: any) => {
    const selectedImage = e.target.files[0];
    setFormData({ ...formData, image: selectedImage });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Handle form submission here, you can send the formData to your backend or perform any necessary action.
    console.log(formData);
  };


  return (
    <Dialog className='' fullWidth maxWidth={"md"} open={isOpen} onClose={() => setIsOpen(false)}>
      <section className='w-full h-full '>
        <div className='flex justify-between m-1'>
          <p className='text-gray-500 text-sm font-bold'>Add Advertisement</p>
          <span className='flex '>
            <HomeIcon className='text-bgColour text-sm m-1' />
            <p className='text-gray-500 text-sm font-bold'>/advertise/add-advertise</p>
          </span>
        </div>
        <form onSubmit={handleSubmit} className='w-full p-6 gap-4 relative '>
          <button className='absolute top-0 right-0' onClick={() => setIsOpen(false)}>
            <CloseIcon className='!text-bgColour !text-4xl absolute -top-3 right-2' />
          </button>

          <div className='w-full flex justify-between center'>
            <label className='w-[20%] text-xs flex font-semibold capitalize'>Link:
              <p className='text-bgColour'>*</p>
            </label>
            <TextField
              name="link"
              label="Enter Link"
              value={formData.link}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
              variant="outlined"
            />
          </div>

          <div className='w-full flex justify-start center'>
            <label className='w-[20%] text-xs flex font-semibold capitalize'>Priority:
              <p className='text-bgColour'>*</p>
            </label>
            <FormControl component="fieldset">
              <RadioGroup
                name="priority"
                value={formData.priority}
                onChange={handlePriorityChange}
                row // Add row prop for horizontal layout
              >
                <FormControlLabel
                  value="High"
                  control={<Radio />}
                  label="High"

                />
                <FormControlLabel
                  value="Medium"
                  control={<Radio />}
                  label="Medium"

                />
                <FormControlLabel
                  value="Low"
                  control={<Radio />}
                  label="Low"
                />
                <FormControlLabel
                  value="None"
                  control={<Radio />}
                  label="None"
                />
              </RadioGroup>
            </FormControl>
          </div>
          <div className='w-full flex justify-start center'>
            <label className='w-[20%] text-xs flex font-semibold capitalize'>Type:
              <p className='text-bgColour'>*</p>
            </label>
            <FormControl component="fieldset" >
              <RadioGroup
                className='text-sm'
                name="type"
                value={formData.type}
                onChange={handleTypeChange}
                row
              >
                <FormControlLabel
                  value="Customer landing page"
                  control={<Radio />}
                  label="Customer landing page"
                />
                <FormControlLabel
                  value="Other medical service page"
                  control={<Radio />}
                  label="Other medical service page"
                />
                <FormControlLabel
                  value="Website"
                  control={<Radio />}
                  label="Website"
                />
              </RadioGroup>
            </FormControl>
          </div>
          <div className='w-full flex justify-start center'>
            <label className='w-[20%] text-xs flex font-semibold capitalize'>Image:
              <p className='text-bgColour'>*</p>
            </label>
            <input
              type="file"
              name="image"
              accept="image/*" // Specify that only image files are allowed
              onChange={handleImageChange}
            />
          </div>
        </form>
      </section>

      <div className='w-full flex justify-center items-center gap-6 mb-3'>
        <Button type="submit" variant="contained"
          className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-green-600 flex gap-1'>Create</Button>
        <Button type="submit" variant="contained"
          className=' px-1 py-1 rounded-md justify-center items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xl capitalize bg-red-600 flex gap-1'
          onClick={() => setIsOpen(false)}>
          Cancel
        </Button>
      </div>
    </Dialog>
  );
}
