import Patients from '@/components/super-admin/Patients/Patients'
import SuperAdminLayout from '@/layouts/SuperAdminLayout'
import React from 'react'

export default function patients() {
  return (
<SuperAdminLayout>
    <Patients/>
</SuperAdminLayout>
  )
}
