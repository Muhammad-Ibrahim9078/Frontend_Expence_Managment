import React from 'react'
import ExpenseBarChart from '../components/ExpenseBarChart'
import ExpenseFetch from '../components/ExpenceFetch'

function Expense() {
  return (
    <div className='mt-8'>
      <ExpenseBarChart />


      <ExpenseFetch />
    </div>
  )
}

export default Expense
