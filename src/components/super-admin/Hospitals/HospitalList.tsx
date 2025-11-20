import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useRouter } from 'next/router';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Switch from '@mui/material/Switch';
import SdStorageIcon from '@mui/icons-material/SdStorage';
import AddHospitalListForm from './Hospitalsform/AddHospitalListForm';
 


export default function HospitalList() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState<any>(false)
  const [isChecked, setIsChecked] = useState(false);

  const handleSwitchChange = () => {
    setIsChecked(!isChecked);
  };

  const handleSearch = (e: any) => {
    setSearchTerm(e.target.value);
    // You can perform your search logic here
  }

  const handleExportToExcel = () => {

    const table = document.getElementById('data-table') as HTMLTableElement | null;

    if (table) {
      const rows = table.getElementsByTagName('tr');
      const data = [];

      // Add table headers (th elements)
      const headerRow = [];
      const headerCells = rows[0].getElementsByTagName('th');
      for (let i = 0; i < headerCells.length; i++) {
        headerRow.push(headerCells[i].innerText);
      }
      data.push(headerRow.join(','));

      for (let i = 1; i < rows.length; i++) {
        const row = [];
        const cells = rows[i].getElementsByTagName('td');

        for (let j = 0; j < cells.length; j++) {
          row.push(cells[j].innerText);
        }

        data.push(row.join(','));
      }

      const csvContent = 'data:text/csv;charset=utf-8,' + data.join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', 'table_data.csv');
      document.body.appendChild(link);
      link.click();
    } else {
      console.error('Table with ID "data-table" not found.');
    }
  };
  return (
    <section className='w-full h-full '>
      <div className='flex justify-between m-1'>
        <p className='text-gray-500 text-sm font-bold'>Hospital List</p>
        <span className='flex '>
          <HomeIcon className='text-bgColour text-sm  m-1' />
          <p className='text-gray-500 text-sm font-bold'>/hospitals</p>
        </span>
      </div>
      <div className='w-full h-[85%] bg-gray-50 mt-6'>
        <div className='w-full  flex justify-end items-center text-black px-4 py-2 gap-3'>
          <button className='px-2 py-1 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white text-sm capitalize bg-cyan-600 flex gap-1' type='button' onClick={() => { setIsOpen(true) }} >
            <AddCircleOutlineIcon className='text-white ' />
            add hospital
          </button>
          <button className='px-2 py-1 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out text-white text-sm capitalize bg-yellow-500 flex gap-1'
            onClick={handleExportToExcel}>
            <SdStorageIcon className='text-white ' />
            export excel</button>

          <span className='relative'>
            <input
              type="search"
              name=""
              id=""
              className='w-70 pl-10 text-sm p-1 rounded-md border-2 border-gray-400'
              placeholder='Search here'
              value={searchTerm}
              onChange={handleSearch}
            />
            <SearchIcon className='absolute top-1/2 left-3 -translate-y-1/2' />
          </span>
        </div>
        <table className='w-full  border mt-8  text-white' id="data-table">
          <thead>
            <tr className='w-full h-[4vh] border text-sm font-bold bg-bgColour text-white'>
              <th className='border'>Sl No.</th>
              <th className='border'>Logo</th>
              <th className='border'>Name</th>
              <th className='border'>Address</th>
              <th className='border'>city</th>
              <th className='border'>state</th>
              <th className='border'>Status</th>
              <th className='border'>Approve</th>
              <th className='border'>Action</th>
            </tr>
          </thead>


          <tbody >
            <tr className='w-full border text-sm h-[4vh]'>
              <td className='border text-center text-black'>1</td>
              <td className='h-16 w-16'>
                <span className='!w-full !h-full !center'>
                <img className='h-6 w-6 m-auto object-contain' alt='' src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png' />
                </span>
              </td>
              <td className='border text-center text-black'>ANANYA HOSPITAL & IVF CENTER</td>
              <td className='border text-center text-black'>Plot No- 1695, Badagada Canal Road</td>
              <td className='border text-center text-black'>Bhubaneswar</td>
              <td className='border text-center text-black'>Odisha</td>
              <td className='border text-center text-black'>
                <Switch
                  checked={isChecked}
                  onChange={handleSwitchChange}
                  color="primary"
                  classes={{
                    switchBase: isChecked ? 'redSwitchBase' : '',
                  }}
                />
              </td>
              <td className='border text-center text-black'>
                <span className=' border border-green-500  rounded-md text-green-500 p-1'>active</span>
              </td>
              <td className=' flex gap-3 justify-center items-center m-3'>
                <span className='bg-cyan-600 h-8 center w-8 text-white p-2  rounded-full '>
                  <VisibilityIcon className=' text-white text-sm' />
                </span>
                <span className='bg-cyan-600 h-8 center w-8 text-white p-2 rounded-full '>
                  <EditIcon className=' text-white text-sm' />
                </span>
              </td>
            </tr>
          </tbody>

        </table>



      </div>
      <AddHospitalListForm isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  )
}
