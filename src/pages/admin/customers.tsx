import Customers from '@/components/super-admin/Customers/Customers'
import SuperAdminLayout from '@/layouts/SuperAdminLayout'
import React from 'react'

export default function customers() {
  return (
   <SuperAdminLayout>
    <Customers/>
   </SuperAdminLayout>
  )
}
