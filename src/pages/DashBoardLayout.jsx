import React from 'react'
import DasboardNav from '../components/DasboardNav'
import { Outlet } from 'react-router-dom'

const DashBoardLayout = () => {
  return (
    <div>
      DashBoard Layout
      <DasboardNav/>
      <Outlet/>
    </div>
  )
}

export default DashBoardLayout
