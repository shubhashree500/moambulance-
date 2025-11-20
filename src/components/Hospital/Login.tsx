import { adminLoginBd, hospitalLoginBg, main_logo } from '@/assets/header'
import React,{useState} from 'react'
import TextField from '@mui/material/TextField';
import LoginIcon from '@mui/icons-material/Login';
import { useRouter } from 'next/router';
import PersonIcon from '@mui/icons-material/Person';
import LockOpenIcon from '@mui/icons-material/LockOpen';
export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter()
    const handleUsernameChange = (event:any) => {
      setUsername(event.target.value);
    };
  
    const handlePasswordChange = (event:any) => {
      setPassword(event.target.value);
    };
    const handleSubmit = async (event:any) => {
      event.preventDefault();
  
      try {
        const response = await fetch('https://moambulance.in/mo-ambulance-api/hospital/users/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password }),
        });
  
        if (response.ok) {
          router.push("./hospital/dashboard")
          console.log('Login successful');
        } else {
          setError('Invalid username or password');
        }
      } catch (error) {
        setError('An error occurred while logging in');
        console.log(error)
      }
    };
  
  return (
    <section className='w-full h-screen center bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${hospitalLoginBg.src})` }}>
        <form action="" onSubmit={handleSubmit} className='w-96 h-96 bg-white relative center_column gap-3 p-4'>
            <span className='w-fit p-2 bg-gray-300 rounded-lg absolute left-1/2 -translate-x-1/2 -top-8'>
            <img src={main_logo.src} alt="" className=' h-12 w-auto' />
            </span>
            <span>
            <h2 className='text-bgColour capitalize text-center font-bold'>Welcome User!</h2>
            <h2 className='text-gray-600 font-bold text-center' >Login to your account </h2>
            </span>
          
            <TextField 
            type='text'
            name='username'
            className='w-full'
            // inputProps={{
            //   height:'5px'
            // }}
            placeholder='username'
            value={username} 
            onChange={handleUsernameChange}
            />
            <TextField 
            type='password'
            name='username'
            className='w-full'
            placeholder='password'
            value={password} 
            onChange={handlePasswordChange}
            />
            <button type='submit' className='w-full  p-3 bg-bgColour text-white uppercase font-bold'>
            <LoginIcon className='text-white mr-2'/>
            login</button>
            <h2 className='text-bgColour  text-center font-normal'>Forgot password</h2>
            <h2 className='font-normal text-center' >{`Don't`} have account? <span className='text-bgColour'>Register</span></h2>
        </form>
    </section>
  )
}
