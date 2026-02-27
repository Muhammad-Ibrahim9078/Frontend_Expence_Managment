import React from 'react'
import IncomeBarChart from '../components/IncomeBarChart'
import IncomeFetch from '../components/IncomeFetch'

function Income() {
  return (
    <div className='mt-8'>
      <IncomeBarChart />

      <IncomeFetch />
    </div>
  )
}

export default Income
