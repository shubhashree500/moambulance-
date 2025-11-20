import { ambulances, orders, patients, revenue, totalkilometer, totalorders, totalpatient, totalrevenue } from "@/assets/dashboard";
import { dashboardArr1type, dashboardArr2type } from "@/types";

export const dashboardArr1:dashboardArr1type[]=[
    {
        id:1,
        title:"total patient",
        number:"-175.00%",
        coundown:"260",
        viewinside:"view inside",
        icons:totalpatient,
    },
    {
        id:2,
        title:"total orders",
        number:"-175.00%",
        coundown:"204",
        viewinside:"view inside",
        icons:totalorders,
    },
    {
        id:1,
        title:"total revenue",
        number:"-150.00%",
        coundown:"710526",
        viewinside:"view inside",
        icons:totalrevenue,
    },
    {
        id:1,
        title:"total kilometer",
        number:"-175.00%",
        coundown:"2493.44",
        viewinside:"view inside",
        icons:totalkilometer,
    },
]


export const dashboardArr2:dashboardArr2type[]=[
    {
        id:1,
        icon:orders,
        title:"total orders",
        number:"0",
    },
    {
        id:2,
        icon:revenue,
        title:"order revenue",
        number:"0",
    },
    {
        id:3,
        icon:patients,
        title:"total patients",
        number:"0",
    },
    {
        id:4,
        icon:ambulances,
        title:"ambulances",
        number:"0",
    },

]