import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navigation from './componrnt/Navigation'
import Content from './componrnt/Content'
import Footer from './componrnt/Footer'
import Button from './componrnt/Button'
import StateComp from './componrnt/StateComp'
import Array from './componrnt/Array'

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
      
      <Navigation />
      <Content data ="Hello World"/>
      <Footer />
      <Button />
      <StateComp />
      <Array />
    </>
  )
}

export default App
