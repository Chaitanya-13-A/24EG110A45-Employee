import React from 'react'
import { useContext } from 'react'
import { counterContextObj } from '../contexts/ContextProvider'
import { useCounterStore } from '../store/useCounterStore'


function Home() {

   return(
    <div>
      <h1 className='text-4xl text-center'>Home</h1>
    </div>
   )
  
}

export default Home