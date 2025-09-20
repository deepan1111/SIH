import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import AyurvedicSupplyChainDashboard from './Page/AyurVeda'
import './App.css'
import AadhaarVerification from './Page/Aathar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div><AyurvedicSupplyChainDashboard/></div>
      {/* <div><AadhaarVerification/></div> */}
    </>
  )
}

export default App
