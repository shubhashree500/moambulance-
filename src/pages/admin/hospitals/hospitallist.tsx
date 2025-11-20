import HospitalList from '@/components/super-admin/Hospitals/HospitalList'
import SuperAdminLayout from '@/layouts/SuperAdminLayout'
import React from 'react'

export default function hospitallist() {
  return (
<SuperAdminLayout>
    <HospitalList/>
</SuperAdminLayout>
  )
}
