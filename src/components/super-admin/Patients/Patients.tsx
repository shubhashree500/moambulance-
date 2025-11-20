import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useRouter } from 'next/router';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Switch from '@mui/material/Switch';
import SdStorageIcon from '@mui/icons-material/SdStorage';
import AddDriverForm from '@/components/Hospital/forms/AddDriverForm';

const patients = [
  {
    id: 1,
    Name: 'SMRUTIRANI JENA',
    Age: 48,
    Gender: 'Female',
    Address: 'BHUBANESWAR',
    PreExistingDisease: '',
    SufferingFrom: 'Deceased',
    Status: 'yes',

  }
  // Add more driver objects as needed
];





export default function Patients() {

  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState<any>(false)
  const [isChecked, setIsChecked] = useState(false);
  const [filteredDrivers, setFilteredDrivers] = useState(patients);



  const handleSwitchChange = () => {
    setIsChecked(!isChecked);
  };

  const handleSearch = (e: any) => {
    setSearchTerm(e.target.value);
    // const searchTerm = e.target.value.toLowerCase();
    // const filtered = drivers.filter(driver => driver.mobileNo.includes(searchTerm));
    // setFilteredDrivers(filtered);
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
        <p className='text-gray-500 text-xl font-semibold'>Patient List</p>
        <span className='flex '>
          <HomeIcon className='text-bgColour text-sm  m-1' />
          <p className='text-gray-500 text-sm font-bold'>/Patient</p>
        </span>
      </div>


      <div className='w-full  h-[8vh] bg-white  mt-6  flex justify-between items-center text-black px-4 py-2 '>
        <div className='justify-start flex gap-3'>
          <span className='relative '>
            <SearchIcon className='absolute text-bgColour  top-1/2 left-3 -translate-y-1/2' />
            <input
              type="search"
              name=""
              id=""
              className='w-70 pl-10 text-sm p-1 rounded-full border-2 border-gray-400'
              placeholder='Search here'
              value={searchTerm}
              onChange={handleSearch}
            />
          </span>

        </div>
        <div className='justify-end flex gap-3'>
          {/* <button className='px-2 py-1 rounded-full justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white text-sm capitalize bg-bgColour hover:bg-cyan-600 flex gap-1' type='button' onClick={() => { setIsOpen(true) }} >
          <AddCircleOutlineIcon className='text-white ' />
          add hospital
        </button> */}
          <button className='px-2 py-1 rounded-full justify-between items-center  active:scale-95 !transition-all !ease-in-out text-white text-sm capitalize bg-bgColour hover:bg-cyan-600
        flex gap-1'
            onClick={handleExportToExcel}>
            <SdStorageIcon className='text-white ' />
            export excel</button>
        </div>
      </div>


      <div className='flex justify-between text-white'>
        <table className='w-full  border mt-8  text-white' id="data-table">
          <thead>
            <tr className='w-full h-[4vh] border text-sm font-bold bg-bgColour text-white'>
              <th className='border'>Sl No.</th>
              <th className='border'>Name</th>
              <th className='border'>Age</th>
              <th className='border'>Gender</th>
              <th className='border'>Address</th>
              <th className='border'>Pre Existing Disease</th>
              <th className='border'>Suffering From</th>
              <th className='border'>Status</th>
              <th className='border'>Action</th>
            </tr>
          </thead>


          <tbody >
            {filteredDrivers.map((patients, index) => (
              <tr className='w-full border text-sm text-center text-black !h-[4vh]' key={patients.id}>
                <td className='border'>{index + 1}</td>
                <td className='border'>{patients.Name} </td>
                <td className='border'>{patients.Age}</td>
                <td className='border'>{patients.Gender}</td>
                <td className='border'>{patients.Address}</td>
                <td className='border'>{patients.PreExistingDisease}</td>
                <td className='border'>{patients.SufferingFrom}</td>
                <td className='border text-green-700 '>
                  <span className='border border-green-700 rounded-md p-1'>{patients.Status}</span></td>
                <td className=' flex gap-3 justify-center items-center m-3'>
                  <VisibilityIcon className=' text-green-700 text-sm' />
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
      <AddDriverForm isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  )
}
