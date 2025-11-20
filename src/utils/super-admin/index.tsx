import DashboardIcon from '@mui/icons-material/Dashboard';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import Person3Icon from '@mui/icons-material/Person3';
import DomainAddIcon from '@mui/icons-material/DomainAdd';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import StorageIcon from '@mui/icons-material/Storage';
import AccessibleIcon from '@mui/icons-material/Accessible';
import BugReportIcon from '@mui/icons-material/BugReport';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SpeedIcon from '@mui/icons-material/Speed';
import DisplaySettingsIcon from '@mui/icons-material/DisplaySettings';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { IOTcompanies, advertises, doctorconsultation, enquiry, homecaree, hospitaldepartment, hospitallist, hospitalservice, hospitaltype, hospitaluser, medicine, mvitalsuser, pathology, reports, servicetype, specialisttype, suffering, testtype } from '@/assets/superadmin';
import { ambulancetype } from '@/assets/reports';
import { superAdminSidebarArrtype } from '@/types';
import { SAambulance, SAbookanambulance, SAcustomer, SAdashboard, SAdriver, SAhealthcare, SAhospitals, SAliveambulance, SAmaster, SAonboarddriver, SAonboardhospital, SAorders, SApatients, SAreports, dashboard, driver, liveambulance } from '@/assets/slidelist';
import { hospitalLoginBg } from '@/assets/header';

export const superAdminSidebarArr:superAdminSidebarArrtype[] = [
    {
        id: 1,
        title: "dashboard",
        icon: SAdashboard,
        path:'/admin/dashboard',
    },
    {
        id: 2,
        title: "live ambulance",
        icon: SAliveambulance,
        path:'/admin/liveambulance',
    },
    {
        id: 3,
        title: "book an ambulance",
        icon: SAbookanambulance,
        path:'/admin/bookanambulance',
    },
    {
        id: 4,
        title: "onboard driver",
        icon: SAonboarddriver,
        path:'/admin/onboarddriver',
    },
    {
        id: 5,
        title: "onboard hospital",
        icon: SAonboardhospital,
        path:'/admin/onboardhospital',
    },
    {
        id: 6,
        title: "hospitals",
        icon: SAhospitals,
        path:'/admin/hospitals/hospitallist',
        submenu: [
            {
                id: 61,
                title: 'Hospital List',
                icon: hospitallist,
                path: '/admin/hospitals/hospitallist',
            },
            {
                id: 62,
                title: 'Hospital User',
                icon: hospitaluser,
                path: '/admin/hospitals/hospitaluser',
            },
            {
                id: 63,
                title: 'Kiosks',
                icon: hospitaluser,
                path: '/admin/hospitals/kiosks',
            },
        ]
    },
    {
        id: 7,
        title: "ambulance",
        icon: SAambulance,
        path:'/admin/ambulance',
    },
    {
        id: 8,
        title: "customers",
        icon: SAcustomer,
        path:'/admin/customers',
    },
    {
        id: 9,
        title: "driver",
        icon: SAdriver,
        path:'/admin/driver',
    },
    {
        id: 10,
        title: "patients",
        icon: SApatients,
        path:'/admin/patients',
    },
    {
        id: 11,
        title: "orders",
        icon: SAorders,
        path:'/admin/orders',
    },
    {
        id: 12,
        title: "master",
        icon: SAmaster,
        path: '/admin/master/hospital_type',
        submenu: [
            {
                id: 121,
                title: 'Hospital Type',
                icon: hospitaltype,
                path: '/admin/master/hospital_type',
            },
            {
                id: 122,
                title: 'Hospital Service',
                icon: hospitalservice,
                path: '/admin/master/hospital_service',
            },
            {
                id: 123,
                title: 'Hospital Department',
                icon: hospitaldepartment,
                path: '/admin/master/hospital_department',
            },
            {
                id: 124,
                title: 'Ambulance Type',
                icon: ambulancetype,
                path: '/admin/master/ambulance_type',
            },
            {
                id: 125,
                title: 'Medicines',
                icon: medicine,
                path: '/admin/master/medicines',
            },
            {
                id: 126,
                title: 'Test Type',
                icon: testtype,
                path: '/admin/master/test_type',
            },
            {
                id: 127,
                title: 'Service Type',
                icon: servicetype,
                path: '/admin/master/service_type',
            },
            {
                id: 128,
                title: 'Specialist Type',
                icon: specialisttype,
                path: '/admin/master/specialist_type',
            },
            {
                id: 129,
                title: 'Suffering',
                icon: suffering,
                path: '/admin/master/suffering',
            },
            {
                id: 1210,
                title: 'Advertises',
                icon: advertises,
                path: '/admin/master/advertises',
            },
            {
                id: 1211,
                title: 'IOT Companies',
                icon: IOTcompanies,
                path: '/admin/master/iot_companies',
            },
            {
                id: 1212,
                title: 'Mvital User',
                icon: mvitalsuser,
                path: '/admin/master/mvital_user',
            },
            {
                id: 1213,
                title: 'Enquiry',
                icon: enquiry,
                path: '/admin/master/enquiry',
            },
        ]
    },
    {
        id: 13,
        title: "health care service",
        icon: SAhealthcare,
        path: '/admin/healthcareservices/medicine_delivery',
        submenu: [
            {
                id: 131,
                title: 'Medicine Delivery',
                icon: servicetype,
                path: '/admin/healthcareservices/medicine_delivery',
            },
            {
                id: 132,
                title: 'Home Care',
                icon: homecaree,
                path: '/admin/healthcareservices/Home_care',
            },
            {
                id: 133,
                title: 'Pathology',
                icon: pathology,
                path: '/admin/healthcareservices/pathology',
            },
            {
                id: 134,
                title: 'Doctor Consultation',
                icon: doctorconsultation,
                path: '/admin/healthcareservices/doctor_consultation',
            },
        ]

    },
    {
        id: 14,
        title: "reports",
        icon: SAreports,
        path: '/admin/reports/total-ambulances',
        submenu: [
            {
                id: 141,
                title: 'Total Ambulances',
                icon: reports,
                path: '/admin/reports/total_ambulances',
            },
            {
                id: 142,
                title: 'Total Rides',
                icon: reports,
                path: '/admin/reports/total_rides',
            },
            {
                id: 143,
                title: 'Ambulance Rides',
                icon: reports,
                path: '/admin/reports/ambulance_rides',
            },
            {
                id: 144,
                title: 'Driver Rides',
                icon: reports,
                path: '/admin/reports/driver_rides',
            },
            {
                id: 145,
                title: 'Hospital Rides',
                icon: reports,
                path: '/admin/reports/hospital_rides',
            }, 
            {
                id: 146,
                title: 'Hospital(Hetypes)',
                icon: reports,
                path: '/admin/reports/hospital_he_types',
            },
            {
                id: 147,
                title: 'Hospital-to-Hospital',
                icon: reports,
                path:'/admin/reports/hospital_to_hospital',
            },
        ]
    },
]

export const superAdminDashboardArrOne = [
    {
        title: "total patients",
        retio: "-72.6%",
        updatedTime: "02:20pm",
        icon: <VaccinesIcon className='!text-bgColour !text-9xl' />,
        amount: "7513"
    },
    {
        title: "total revenue",
        retio: "+6.92%",
        updatedTime: "10:30am",
        icon: <TrendingUpIcon className='!text-bgColour !text-9xl' />,
        amount: "18868206"
    },
    {
        title: "total kilometers",
        retio: "+6.92%",
        updatedTime: "10:30am",
        icon: <SpeedIcon className='!text-bgColour !text-9xl' />,
        amount: "400064.54"
    },
    {
        title: "total hospital partners",
        retio: "-25.92%",
        updatedTime: "10:30am",
        icon: <DomainAddIcon className='!text-bgColour !text-9xl' />,
        amount: "66"
    },
]

export const superAdminFooterArr = [
    {
        id: 1,
        title: "total order",
        icon: <ListAltIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 2,
        title: "order revenue",
        icon: <TrendingUpIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 3,
        title: "mhu screening",
        icon: <DisplaySettingsIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 4,
        title: "mhu revinue",
        icon: <TrendingUpIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 5,
        title: "drivers",
        icon: <Person3Icon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 6,
        title: "ambulance",
        icon: <DirectionsCarIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 7,
        title: "enquiries",
        icon: <SupportAgentIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    },
    {
        id: 8,
        title: "hospital partners",
        icon: <DomainAddIcon className='!text-bgColour !text-9xl' />,
        amount: "0"
    }
]