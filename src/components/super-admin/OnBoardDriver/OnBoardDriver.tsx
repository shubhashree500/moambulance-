import React, { useState } from 'react'
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';


export default function OnBoardDriver() {
  const [sliderOpen, setSliderOpen] = useState(false);
  const [Driver, setDriver] = useState();
  const [DriveMobile, setDriveMobile] = useState();
  const [AmbulanceNo, setAmbulanceNo] = useState();


  const handleDriverChange = (e: any) => {
    setDriver(e.target.value);
  };

  const handleDriveMobileChange = (e: any) => {
    setDriveMobile(e.target.value);
  };

  const handleFirstChange = (e: any) => {
    setAmbulanceNo(e.target.value);
  };

  const toggleSlider = () => {
    setSliderOpen(!sliderOpen);
  };

  return (
    <section className='w-full h-screen'>
      <div className='w-full h-screen rounded-s-xl overflow-hidden  relative'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.271023033684!2d85.84975087614916!3d20.289046012771887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a78a544a92bd%3A0x74ce3c5275336082!2sMOAMBULANCE!5e0!3m2!1sen!2sin!4v1696318597137!5m2!1sen!2sin" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className='w-full h-full'></iframe>
        <div className='absolute top-0 -left-6 p-5 w-full'>
          <button className='bg-red-600 p-2 text-white font-bold hover:bg-cyan-600'>
            DASHBOARD
          </button>

          <div className={` bg-cyan-600 p-4 h-80 relative rounded-lg shadow-md mt-40 ${sliderOpen ? 'w-10' : 'w-[17%]'}`}>
            <ArrowCircleRightIcon
              className={`text-white  cursor-pointer absolute right-2  ${sliderOpen ? 'rotate-0' : 'rotate-180'}`}
              onClick={toggleSlider}
            />
            {!sliderOpen &&
              <div className='w-[85%] flex flex-col gap-4'>
                <h2 className='w-full text-sm text-white font-semibold '>Auto Refresh</h2>
                <h2 className='w-full text-sm text-white font-semibold '>Total Drivers(130)</h2>
                <input className='w-full bg-gray-200 p-1 text-black text-sm h-10 rounded'
                  id="drivername"
                  placeholder="Driver Name"
                  value={Driver}
                  onChange={handleDriverChange}
                />
                <input className='w-full bg-gray-200 p-1 text-black text-sm h-10 rounded'
                  id="drivermobileno"
                  placeholder="Driver Mobile No."
                  value={DriveMobile}
                  onChange={handleDriveMobileChange}
                />
                <input className='w-full bg-gray-200 p-1 text-black text-sm h-10 rounded'
                  id="ambulanceno"
                  placeholder="Ambulance no"
                  value={AmbulanceNo}
                  onChange={handleFirstChange}
                />
                <button type='submit' className='w-[80px] active:scale-95 !transition-all !ease-in-out !duration-300 font-bold  h-full rounded p-1 text-white bg-bgColour mx-auto'>
                  SUBMIT
                </button>
              </div>
            }
          </div>
        </div>

      </div>
    </section>
  )
}
