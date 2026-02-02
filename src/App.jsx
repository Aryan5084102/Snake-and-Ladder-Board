import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SnakeLadder from './component/SnakeLadder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SnakeLadder />
    </>
  )
}

export default App
