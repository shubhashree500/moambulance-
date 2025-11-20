import React, { ReactElement } from "react";
import HospitalHeader from './HospitalHeader'
import { hospitalArr } from '@/utils/hospital'
import HospitalFooter from "./HospitalFooter";
import { useRouter } from 'next/router'
import HospitalSidebar from "./HospitalSidebar";


type prop = {
    title?: string;
    children: ReactElement | ReactElement[];
  };

export default function HospitalLayout({ children, title = "" }: prop) {
  const router = useRouter()
  return (
    <>
    <HospitalHeader/>
    <div className="w-full flex">
   <HospitalSidebar/>
      <>{children}</>
      </div>
      <HospitalFooter/>
    </>
  )
}
