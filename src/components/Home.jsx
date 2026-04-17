import React from 'react'
import { useContext } from 'react'
import { counterContextObj } from '../contexts/ContextProvider'
import { useCounterStore } from '../store/useCounterStore'


function Home() {

  /*
  Major mistake is to use useState in every component to manage state. It will create multiple states and it will be difficult to manage. So we can use Context API or Zustand to manage state globally.
  let {counter,changeCounter}=useContext();

  */

  //Call useCounterStore hook to get sate of Zustand Store
  let newCounter=useCounterStore(state=>state.newCounter);
  //Call useCounterStore hook to get function of Zustand Store
  let incrementCounter=useCounterStore(state=>state.incrementCounter);
  let decrementCounter=useCounterStore(state=>state.decrementCounter);
  let reset=useCounterStore(state=>state.reset);
  let reset1=useCounterStore(state=>state.reset1);
  let decrementCounter1=useCounterStore(state=>state.decrementCounter1);
  const {counter,changeCounter,counter1,changeCounter1}=useContext(counterContextObj)
  return (
    <div className='p-4'>
      <h1 className='text-4xl'>counter: {counter}</h1>
      <button onClick={changeCounter} className='bg-blue-400 p-2 rounded-2xl text-white'>
        Change Counter
      </button>

       
      <div className='p-4 text'>
      <h1 className='text-4xl '>counter1: {counter1}</h1>
      <button onClick={changeCounter1} className='bg-blue-400 p-2 rounded-2xl text-white'>
        Change Counter1
      </button>
      </div>

      <div className='p-4 text'>
      <h1 className='text-4xl '>Zustand Counter: {newCounter}</h1>
      <button onClick={incrementCounter} className='bg-green-400 p-2 rounded-2xl text-white'>
        Increment Counter
      </button>
      <button onClick={decrementCounter} className='bg-red-400 p-2 rounded-2xl text-white mx-2'>
        Decrement Counter
      </button>
      <button onClick={reset} className='bg-gray-400 p-2 rounded-2xl text-white'>
        Reset Counter
      </button>
      <button onClick={reset1} className='bg-gray-400 p-2 rounded-2xl text-white mx-2'>
        Reset Counter to 500
      </button>
      <button onClick={decrementCounter1} className='bg-red-400 p-2 rounded-2xl text-white mx-2'>
        Decrement Counter by 20
      </button>
      </div>

    </div>
  )
}

export default Home