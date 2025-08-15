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
import Comp1 from './componrnt/Comp1'
import Comp2 from './componrnt/Comp2'
import RegistrationForm from './componrnt/RegistrationForm'
import RegistrationFormUn from './componrnt/RegistratioFormUn'

function App() {
  const [data, setData] = useState(0);
  function increment(d)
  {
    setData(data+d);
  }
  return (
    <>
      
      <Navigation />
      <Content data ="Hello World"/>
      <Footer />
      <Button />
      <StateComp />
      <Array />
      <Comp1 data={data} increment={increment}/>
      <Comp2 />
      <RegistrationForm />
      <RegistrationFormUn />
      </>
  )
}

export default App
