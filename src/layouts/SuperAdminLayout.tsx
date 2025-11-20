import React, { ReactElement } from "react";
import Header from "./Header";
import Sidebar from "@/components/super-admin/superadmindashbord/Sidebar";
type prop = {
  title?: string;
  children: ReactElement | ReactElement[];
};
export default function SuperAdminLayout({ children, title = "" }: prop) {
  return (
    <>
    <Header/>
  <div className="w-full flex">
    <Sidebar/>
      <>{children}</>
      </div>
    </>
  );
}