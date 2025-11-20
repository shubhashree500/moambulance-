import { timetaken } from '@/assets/reports'
import driver from '@/pages/admin/driver'
import React, { useState } from 'react'
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SocialDistanceIcon from '@mui/icons-material/SocialDistance';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import CallIcon from '@mui/icons-material/Call';
import NumbersIcon from '@mui/icons-material/Numbers';
import WcIcon from '@mui/icons-material/Wc';
import CoronavirusIcon from '@mui/icons-material/Coronavirus';




export default function LiveAmbulance() {
  const [sliderOpen, setSliderOpen] = useState(false);

  const toggleSlider = () => {
    setSliderOpen(!sliderOpen);
  };


  // const card = document.getElementById("moving-card") as HTMLElement;

  // if (card) {
  //   document.addEventListener("mousemove", (e) => {
  //     // Calculate the new position of the card relative to the mouse pointer
  //     const xOffset = -50; // Adjust this value to fine-tune the card's position
  //     const yOffset = -50;
  
  //     const x = e.clientX + xOffset;
  //     const y = e.clientY + yOffset;
  
  //     // Set the card's position
  //     card.style.left = x + "px";
  //     card.style.top = y + "px";
  //   });
  // } else {
  //   console.error("Element with ID 'moving-card' not found.");
  // }
  
  


  return (
    <section className='w-full h-screen'>
      <div className='w-full h-screen rounded-s-xl overflow-hidden  relative'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.271023033684!2d85.84975087614916!3d20.289046012771887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a78a544a92bd%3A0x74ce3c5275336082!2sMOAMBULANCE!5e0!3m2!1sen!2sin!4v1696318597137!5m2!1sen!2sin" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className='w-full h-full'></iframe>
        <div className='absolute top-0 -left-6 p-5 w-full '>
          <button className='bg-red-600 p-2 text-white font-bold hover:bg-cyan-600'>
            DASHBOARD
          </button>

          {/* //ambulance card start */}
          <div className={` bg-cyan-600 p-2 h-96 relative rounded-lg shadow-md mt-4 ${sliderOpen ? 'w-10' : 'w-[25%]'}`}>

            <ArrowCircleRightIcon
              className={`text-white cursor-pointer absolute right-2  ${sliderOpen ? 'rotate-0' : 'rotate-180'}`}
              onClick={toggleSlider}
            />

            {!sliderOpen &&
              <div className='w-[85%] flex flex-col'>
                <h2 className='w-full text-lg text-white font-semibold '>Ambulances(6)</h2>
                <div className='w-full h-full flex gap-1 '>
                  <span className='w-20  p-2 center '>
                    <img className='' alt='' src='https://www.svgrepo.com//show/18991/ambulance.svg' />
                  </span>
                  <span className='w-full center'>
                    <label className='w-full text-white text-xs '>BLS</label>
                  </span>
                  <span className='w-full center'>
                    <label className='w-full text-white text-xs '> OD021234</label>
                  </span>
                </div>
                <div className='w-full h-full flex gap-1 -mt-3 border-b-2'>
                  <span className='w-20  p-2 center'>
                    <img className='' alt='' src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png' />
                  </span>
                  <span className='w-full center'>
                    <label className='w-full text-white text-xs uppercase'>balia sahoo</label>
                  </span>
                  <span className='w-full center'>
                    <label className='w-full text-white text-xs '> 9856231245</label>
                  </span>
                </div>
              </div>
            }
          </div>
          {/* //ambulance card end */}



          {/* //ambulance details start */}
          <div  id="moving-card" className='w-[40%] justify-end  ml-[60%] items-end bg-white p-4 rounded-lg shadow-md m-4'>
            <div className='w-full h-full flex gap-4 mt-2 '>
              <span className='w-full  center gap-2'>
                <LocationOnIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>start Location</label>
              </span>
              <span className='w-full center gap-2'>
                <LocationOnIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>end Location</label>
              </span>
              <span className='w-full  center gap-2'>
                <SocialDistanceIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>distance</label>
              </span>
              <span className='w-full center gap-2'>
                <AccessTimeIcon className='text-black ' />
                <label className='w-full text-black text-xs uppercase'>estimated time</label>
              </span>
            </div>
            <div className='w-full h-full flex gap-4 mt-2 bg-cyan-400 p-2 rounded-sm '>
              <span className='w-full  gap-2 center'>
                <PersonIcon className='text-black ' />
                <label className='w-full text-black text-xs center uppercase'>patient name</label>
              </span>
              <span className='w-full center gap-2'>
                <CallIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>phone</label>
              </span>
              <span className='w-full center  gap-2'>
                <WcIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>gender</label>
              </span>
              <span className='w-full center gap-2'>
                <NumbersIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>age</label>
              </span>
              <span className='w-full center'>
                <CoronavirusIcon className='text-black' />
                <label className='w-full text-black text-xs uppercase'>disease</label>
              </span>
            </div>
          </div>
          {/* //ambulance details end */}
        </div>

      </div>
    </section>


  )
}
