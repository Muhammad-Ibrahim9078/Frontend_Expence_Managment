import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import TopCard from '../components/TopCard'
import AllFetch from '../components/AllFetch'

function Dashboard() {

  return (
    <div className='mt-5'>

      {/* Sidebar */}

      {/* Main Content */}
      <div className="">
        <TopCard />


<AllFetch />
        
      </div>

    </div>
  )
}

export default Dashboard