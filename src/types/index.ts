

export type dashboardArr1type={
    id:number,
    title:string,
    number:string,
    coundown:string,
    viewinside:string,
    icons:
    {
        src:string
    },
}

export type dashboardArr2type={
    id:number,
    icon:{
        src:string
    },
    title:string,
    number:string,
}

export type hospitalArrtype={
    id:number,
        title:string,
        icon:{
            src:any
        },
        path:string,
        subnav?:any,
}


export type superAdminSidebarArrtype={
    id: number,
        title:string,
        icon:{
            src:any
        },
        path?:string,
        submenu?:any
}

export type OrdersArrType={
    id:number,
    orderno:string,
    ambulancenumber:string,
    price:string,
    customername:string,
    customernumber:string,
    drivername:string,
    drivernumber:string,
    orderby:string,
    date:string,
    confirmstatus:string,
    status:string,
    action:string, 
}