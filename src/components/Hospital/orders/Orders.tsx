import React, { useState,  useEffect } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import { OrdersArr } from '@/utils/orders';
// import MaterialTable from 'material-table';
import SdStorageIcon from '@mui/icons-material/SdStorage';

 

export default function Orders() {
    const [searchTerm, setSearchTerm] = useState('');
    // const [data, setData] = useState<any>(OrdersArr);

    // const columns = [
    //     { title: 'ID', field: 'id' },
    //     { title: 'Order No', field: 'orderno' },
    //     { title: 'Ambulance Number', field: 'ambulancenumber' },
    //     { title: 'Price', field: 'price' },
    //     { title: 'Customer Name', field: 'customername' },
    //     { title: 'Customer Number', field: 'customernumber' },
    //     { title: 'Driver Name', field: 'drivername' },
    //     { title: 'Driver Number', field: 'drivernumber' },
    //     { title: 'Ordered By', field: 'orderby' },
    //     { title: 'Date', field: 'date' },
    //     { title: 'Confirm Status', field: 'confirmstatus' },
    //     { title: 'Status', field: 'status' },
    //     { title: 'Action', field: 'action' },
    // ];

    // useEffect(() => {
    // setData(OrdersArr)   
    // },)
    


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
                <p className='text-gray-500 text-xl font-bold'> Orders</p>
                <span className='flex '>
                    <HomeIcon className='text-bgColour m-1' />
                    <p className='text-gray-500 text-xl font-bold'>/Orders</p>
                </span>
            </div>
            <div className='w-full h-[85%] bg-gray-50 mt-6'>
                <div className='w-full  flex justify-end items-center text-black px-4 py-2 gap-3'>
                 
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
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Sl No.</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Order No</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Ambulance Number</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Price</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Customer Name</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>customer Number</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Driver Name</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Driver Number</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Order By</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Date</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Confirm Status</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Status</th>
                    <th className='border capitalize text-sm font-bold bg-bgColour text-white'>Action</th>
                </tr>
            </thead>

            {
                OrdersArr.map((item,index)=>
                <tbody key={item.id}>
                <tr className='w-full border  h-[6vh]'>
                    <td className='border text-center text-black '>{item.id}</td>
                    <td className='border text-center text-black'>{item.orderno}</td>
                    <td className='border text-center text-black'>{item.ambulancenumber}</td>
                    <td className='border text-center text-black'>{item.price}</td>
                    <td className='border text-center text-black'>{item.customername}</td>
                    <td className='border text-center text-black'>{item.customernumber}</td>
                    <td className='border text-center text-black'>{item.drivername}</td>
                    <td className='border text-center text-black'>{item.drivernumber}</td>
                    <td className='border text-center text-black'>{item.orderby}</td>
                    <td className='border text-center text-black'>{item.date}</td>
                    <td className='border text-center text-black'>
                    <span className=' border border-red-500 rounded-md text-red-500 p-1'>{item.confirmstatus}</span></td>
                    <td className='border text-center text-black'>
                        <span className=' border border-green-500 rounded-md text-green-500 p-1'>{item.status}</span></td>
                    <td className='border  text-center text-black'>
                        <span className='bg-cyan-600 text-white p-2 rounded-lg '>{item.action}</span></td>
                </tr>
            </tbody>
                )
            }
           
               
        </table>
{/* 
                <MaterialTable 
                    title="Orders"
                    columns={columns}
                    data={data}
                /> */}

            </div>


        </section>
    )
}

