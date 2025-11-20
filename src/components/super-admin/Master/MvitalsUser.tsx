import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import { useRouter } from 'next/router';
import Switch from '@mui/material/Switch';
import SdStorageIcon from '@mui/icons-material/SdStorage';
import EditIcon from '@mui/icons-material/Edit';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import AddAdvertiseForm from './Forms/AddAdvertiseForm';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIOTcompanies from './Forms/AddIOTcompanies';
import AddMvitalUserForm from './Forms/AddMvitalUserForm';

export default function MvitalsUser() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isOpen, setIsOpen] = useState<any>(false)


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
        <p className='text-gray-500 text-lg font-semibold'>Mvitals Users</p>
        <span className='flex '>
          <HomeIcon className='text-bgColour text-sm  m-1' />
          <p className='text-gray-500 text-sm font-bold'>/Mvitals-Users</p>
        </span>
      </div>


      <div className='w-full h-[85%] mt-6 rounded-lg shadow-md bg-gray-100'>
        <div className='w-full  flex flex-col justify-end items-end text-black px-4  gap-3'>
          <div className='flex gap-2'>
            <button className='px-2 py-1 mt-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out text-white text-sm capitalize bg-cyan-600 flex gap-1 hover:bg-cyan-700'
              onClick={() => {
                setIsOpen(true)
              }}
            >
              <AddCircleOutlineIcon className='text-white ' />
              Create Mvitals Users
            </button>
            <span className='relative mt-2 '>
                <input
                    type="search"
                    name=""
                    id=""
                    className='w-60 pl-10 text-sm p-1 rounded-md border-2 border-gray-400'
                    placeholder='Search here'
                    value={searchTerm}
                    onChange={handleSearch}
                />
                <SearchIcon className='absolute top-1/2 left-3 -translate-y-1/2' />
            </span>
          </div>

          <table className='w-full  border mt-5  text-white' id="data-table">
            <thead>
              <tr className='w-full h-[4vh] border text-sm font-bold bg-bgColour text-white'>
                <th className='border'>Sl No.</th>
                <th className='border'>UserName	</th>
                <th className='border'>Ambulance</th>
                <th className='border'>Ambulance Type</th>
                <th className='border'>MHU</th>
                <th className='border'>IOT COMPANY</th>
                <th className='border'>IOT COMPANY DEVICE</th>
                <th className='border'>Status</th>
              </tr>
            </thead>


            <tbody >
              <tr className='w-full border text-sm h-[4vh]'>
                <td className='border text-center text-black'>1</td>
                <td className='border text-center text-black'>mvital_2</td>
                <td className='border text-center text-black'>OD13F2333	</td>
                <td className='border text-center text-black'>ALS</td>
                <td className='border text-center text-black'>
                  <span className='px-1 py-1 rounded-md justify-center items-center active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-semibold text-xs capitalize bg-red-600'
                  >no</span></td>
                <td className='border text-center text-black'>NA</td>
                <td className='border text-center text-black'>NA</td>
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

              </tr>
            </tbody>
          </table>

        </div>

      </div>
      <AddMvitalUserForm isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  )
}
