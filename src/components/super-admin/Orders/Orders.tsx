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
import BlockIcon from '@mui/icons-material/Block';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

const BaseUrl='https://moambulance.in/mo-ambulance-api/';

const orders = [
  {
    id: 1,
    OrderNo: '6298',
    AmbulanceNumber: "OD02BV5699",
    Price: '3609',
    CustomerName: 'gfdhdfh',
    CustomerNumber: '9556715538',
    DriverName: 'fjfgjfgj',
    DriverNumber: '4568523570',
    OrderBy: 'Hospital',
    Date: 'Nov 6, 2023	',
    ConfirmStatus: 'Not Confirmed',
    Status: 'new',
    Action: '',
  },
  {
    id: 2,
    OrderNo: '5298',
    AmbulanceNumber: "OD02CV4569",
    Price: '4509',
    CustomerName: 'isha',
    CustomerNumber: '45698258',
    DriverName: 'dgavsdghd',
    DriverNumber: '7896541230',
    OrderBy: 'Hospital',
    Date: 'Nov 5, 2023	',
    ConfirmStatus: 'Confirmed',
    Status: 'new',
    Action: '',
  },
  {
    id: 3,
    OrderNo: '9298',
    AmbulanceNumber: "OD02BV0000",
    Price: '9609',
    CustomerName: 'dfgfdgfdg',
    CustomerNumber: '7895551231',
    DriverName: 'Deepak Mallik',
    DriverNumber: '8484906959',
    OrderBy: 'Hospital',
    Date: 'Nov 10, 2023	',
    ConfirmStatus: 'Not Confirmed',
    Status: 'new',
    Action: '',
  }
];

export default function Orders() {
  const router = useRouter();
  const [searchAmbulanceNumber, setSearchAmbulanceNumber] = useState('');
  const [searchDriverNumber, setSearchDriverNumber] = useState('');
  const [searchDriverName, setSearchDriverName] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredOrders, setFilteredOrders] = useState(orders);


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
        <p className='text-gray-500 text-xl font-semibold'>Order List</p>
        <span className='flex '>
          <HomeIcon className='text-bgColour text-sm  m-1' />
          <p className='text-gray-500 text-sm font-bold'>/Order List</p>
        </span>
      </div>


      <div className='w-full  h-[8vh] bg-white  mt-6  flex justify-between items-center text-black px-4 py-2 '>
        <div className='justify-start flex gap-3'>
          <span className='relative '>
            <SearchIcon className='absolute text-bgColour  top-1/2 left-3 -translate-y-1/2' />
            <input
              type='search'
              name='ambulanceNumberSearch'
              id='ambulanceNumberSearch'
              className='w-70 pl-10 text-sm p-1 rounded-full border-2 border-gray-400'
              placeholder='Search Ambulance Number'
             
            />
          </span>
          <span className='relative '>
            <SearchIcon className='absolute text-bgColour  top-1/2 left-3 -translate-y-1/2' />
            <input
              type='search'
              name='driverNumberSearch'
              id='driverNumberSearch'
              className='w-70 pl-10 text-sm p-1 rounded-full border-2 border-gray-400'
              placeholder='Search Driver Number'
         
            />
          </span>
          <span className='relative '>
            <SearchIcon className='absolute text-bgColour  top-1/2 left-3 -translate-y-1/2' />
            <input
              type="search"
              name=""
              id=""
              className='w-70 pl-10 text-sm p-1 rounded-full border-2 border-gray-400'
              placeholder='Search Driver Name'
      
            />
          </span>

        </div>
        <div className='justify-end flex gap-3'>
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
              <th className='border'>Order No.</th>
              <th className='border'>Ambulance Number</th>
              <th className='border'>Price</th>
              <th className='border'>Customer Name</th>
              <th className='border'>Customer Number</th>
              <th className='border'>Driver Name</th>
              <th className='border'>Driver Number</th>
              <th className='border'>Order By</th>
              <th className='border'>Date</th>
              <th className='border'>Confirm Status</th>
              <th className='border'>Status</th>
              <th className='border'>Action</th>
            </tr>
          </thead>


          <tbody >
            {filteredOrders.map((orders, index) => (
              <tr className='w-full border text-sm text-center text-black '
                key={orders.id}>
                <td className='border'>{index + 1}</td>
                <td className='border'>{orders.OrderNo} </td>
                <td className='border'>{orders.AmbulanceNumber}</td>
                <td className='border'>{orders.Price}</td>
                <td className='border'>{orders.CustomerName}</td>
                <td className='border'>{orders.CustomerNumber}</td>
                <td className='border'>{orders.DriverName}</td>
                <td className='border'>{orders.DriverNumber}</td>
                <td className='border'>{orders.OrderBy}</td>
                <td className='border'>{orders.Date}</td>
                <td className='border'>{orders.ConfirmStatus}</td>
                <td className='border'>{orders.Status}</td>
                <td className='flex items-center justify-center gap-1'>
                  <button className='flex items-center justify-center'>
                    <BlockIcon className='text-lg text-bgColour' />
                  </button>
                  <button className='flex items-center justify-center'>
                    <LocalShippingIcon className='text-lg text-blue-700' />
                  </button>
                  <button className='flex items-center justify-center'>
                    <InsertDriveFileIcon className='text-lg text-green-800' />
                  </button>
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
