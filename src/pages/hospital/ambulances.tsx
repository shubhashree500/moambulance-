import AmbulanceList from '@/components/Hospital/ambulances/AmbulanceList'
import HospitalLayout from '@/layouts/HospitalLayout'
import React from 'react'

export default function ambulances() {
  return (
    <HospitalLayout>
        <AmbulanceList/>
    </HospitalLayout>
  )
}
