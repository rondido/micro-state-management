import { useEffect, useState } from 'react'
import './App.css'

const useCount = () =>{
  const [count, setCount] = useState(0)

  useEffect(()=>{
    console.log(count)
  },[count])
  return [count,setCount]
}


function App() {
  const [count, setCount] = useState(0)


  return (
    <>
    {count}
    <button onClick={()=>setCount((c)=>c+1)}>1</button>
         
    </>
  )
}

export default App
