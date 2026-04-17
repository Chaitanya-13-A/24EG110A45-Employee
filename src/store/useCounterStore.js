import {create} from 'zustand'

//create store
export const useCounterStore=create((set)=>({
    //state
    newCounter:0,
    
    //add user state(name,age,email)
    user:{name:"chaitanya",age:19,email:"chaitanya1@gmail.com"},
    //Function to change email of user
    changeEmail:(newEmail)=>set((state)=>({...state.user,email:newEmail})),
    //For age
    changeAge:(newAge)=>set((state)=>({...state.user,age:newAge})),
     
    //function to change state
    incrementCounter:()=>{set((state)=>({newCounter:state.newCounter+1}))},
    decrementCounter:()=>{set((state)=>({newCounter:state.newCounter-1}))},
    decrementCounter1:()=>{set((state)=>({newCounter:state.newCounter-20}))},
    reset:()=>set({newCounter:0}),
    reset1:()=>set({newCounter:500})



}))