import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Student from './components/student.jsx'
import TeachingStaff from './components/teachingstaff.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Student />
      <TeachingStaff />
      <nonteachingstaff/>
    </>
  )
}

export default App
