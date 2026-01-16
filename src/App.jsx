import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { AiFillAccountBook } from "react-icons/ai";
import Navbar from './components/Navbar.jsx'
import Content from './components/Content.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Content />

    </>
  )
}

export default App
