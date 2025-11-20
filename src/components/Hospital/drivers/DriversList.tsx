import React, { useState } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useRouter } from 'next/router';
import AddDriverForm from '../forms/AddDriverForm';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Switch from '@mui/material/Switch';
import SdStorageIcon from '@mui/icons-material/SdStorage';


export default function DriversList() {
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

    // const columns = [
    //     { title: 'ID', field: 'id' },
    //     { title: 'Profile Image', field: 'profileimage' },
    //     { title: 'Name', field: 'name' },
    //     { title: 'Email', field: 'email' },
    //     { title: 'Mobile', field: 'mobile' },
    //     { title: 'Country', field: 'country' },
    //     { title: 'Status', field: 'status' },
    //     { title: 'Approve', field: 'approve' },
    //     { title: 'Action', field: 'action' },

    // ];
    // const data = [
    //     // Your driver data goes here as an array of objects
    //     // Example:
    //     { id: 1, profileimage: 'image1.jpg ', name: 'John Doe', email: 'johndoe@example.com', mobile: '123-456-7890', country: 'USA', status: 'Active', approve: 'Yes' },
    // ];

    // console.log(isOpen)
    return (
        <section className='w-full h-full '>
            <div className='flex justify-between m-1'>
                <p className='text-gray-500 text-xl font-bold'>Drivers</p>
                <span className='flex '>
                    <HomeIcon className='text-bgColour m-1' />
                    <p className='text-gray-500 text-xl font-bold'>/Drivers</p>
                </span>
            </div>
            <div className='w-full h-[85%] bg-gray-50 mt-6'>
                <div className='w-full  flex justify-end items-center text-black px-4 py-2 gap-3'>
                    <button className='px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out !duration-300 text-white font-bold text-xl capitalize bg-cyan-600 flex gap-1' type='button' onClick={() => { setIsOpen(true) }} >
                        <AddCircleOutlineIcon className='text-white ' />
                        add driver
                    </button>

                    <button className='px-2 py-2 rounded-md justify-between items-center  active:scale-95 !transition-all !ease-in-out text-white font-bold text-xl capitalize bg-yellow-500 flex gap-1'
                        onClick={handleExportToExcel}>
                        <SdStorageIcon className='text-white ' />
                        export excel</button>
                    <span className='relative'>
                        <input
                            type="search"
                            name=""
                            id=""
                            className='w-70 pl-10 text-lg p-1 rounded-md border-2 border-gray-400'
                            placeholder='Search here'
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                        <SearchIcon className='absolute top-1/2 left-3 -translate-y-1/2' />
                    </span>
                </div>
                <table className='w-full  border mt-8  text-white' id="data-table">
                    <thead>
                        <tr className='w-full h-[6vh] border text-sm font-bold bg-bgColour text-white'>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Sl No.</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Profile Image</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Name</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Email</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Mobile</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Country</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Status</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Approve</th>
                            <th className='border text-sm font-bold bg-bgColour text-white capitalize'>Action</th>

                        </tr>
                    </thead>


                    <tbody >
                        <tr className='w-full border  h-[6vh]'>
                            <td className='border text-center text-black'>hfghdsgf</td>
                            <td className='border text-center text-black'>hfghdsgf</td>
                            <td className='border text-center text-black'>hfghdsgf</td>
                            <td className='border text-center text-black'>hfghdsgf</td>
                            <td className='border text-center text-black'>hfghdsgf</td>
                            <td className='border text-center text-black'>hfghdsgf</td>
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
                                <span className=' border border-green-500 rounded-md text-green-500 p-1'>active</span>
                            </td>
                            <td className=' flex gap-3 justify-center items-center m-2'>
                                <span className='bg-cyan-600 flex text-white p-2  rounded-full '>
                                    <VisibilityIcon className=' text-white' />
                                </span>
                                <span className='bg-cyan-600 text-white p-2 rounded-full '>
                                    <EditIcon className=' text-white' />
                                </span>
                            </td>

                        </tr>
                    </tbody>

                </table>

                {/* <MaterialTable
                    title="Orders"
                    columns={columns}
                    data={data}
                /> */}



            </div>
            <AddDriverForm isOpen={isOpen} setIsOpen={setIsOpen} />
        </section>


    )
}
