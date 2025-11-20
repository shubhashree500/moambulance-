
import { ambulancerevenue, ambulancetype, moambulancepatients, timetaken, totalrides, typeofpatient } from '@/assets/reports';
import { ambulances, bookanambulance, dashboard, driver, help, liveambulance, managebeds, manageprices, orders, reports } from '@/assets/slidelist';





import { hospitalArrtype } from '@/types';


export const hospitalArr: hospitalArrtype[] = [
    {
        id: 1,
        title: "dashboard",
        icon: dashboard,
        path:'/hospital/dashboard',
    },
    {
        id: 2,
        title: "live ambulance",
        icon: liveambulance,
        path: '/hospital/liveambulance',
    },
    {
        id: 3,
        title: "book an ambulance",
        icon: bookanambulance,
        path: '/hospital/bookanambulance',
    },
    {
        id: 4,
        title: "orders",
        icon: orders,
        path: '/hospital/orders',
    },
    {
        id: 5,
        title: "drivers",
        icon: driver,
        path: '/hospital/drivers',
    },
    {
        id: 6,
        title: "ambulances",
        icon: ambulances,
        path: '/hospital/ambulances',
    },
    {
        id: 7,
        title: "manage prices",
        icon: manageprices,
        path: '/hospital/manageprices',
    },
    {
        id: 8,
        title: "manage beds",
        icon: managebeds,
        path: '/hospital/managebeds',
    },
    {
        id: 9,
        title: "reports",
        icon: reports,
        path:'/hospital/reports/totalRides',
        subnav: [
            {
                id:91,
                title: 'Total Rides',
                icon: totalrides,
                path: '/hospital/report/totalrides',
            },
            {
                id:92,
                title: 'Ambulance Type',
                icon: ambulancetype,
                path: '/hospital/report/ambulancetype',
            },
            {
                id:93,
                title: 'Patient Type',
                icon: typeofpatient,
                path: '/hospital/report/patienttype',
            },
            {
                id:94,
                title: 'Time Taken',
                icon: timetaken,
                path: '/hospital/report/timetaken',
            },
            {
                id:95,
                title: 'Ambulance Revenue',
                icon: ambulancerevenue,
                path: '/hospital/report/ambulancerevenue',
            },
            {
                id:96,
                title: 'Mo Ambulance Patients',
                icon: moambulancepatients,
                path: '/hospital/report/moambulancepatient',
            },

        ],
    },
    {
        id: 10,
        title: "help",
        icon: help,
        path: '/hospital/help',
    },
] 