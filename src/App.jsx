import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import BaseLayout from './Layouts/BaseLayout/BaseLayout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BaseLayout >
        main
      </BaseLayout>
    </>
  )
}

export default App
