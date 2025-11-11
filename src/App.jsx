import React from 'react'
import Footer from './components/Footer'
import NavComp from './components/NavComp'
import Home from './components/Home'
{
  /* The following line can be included in your src/index.js or App.js file */
}
import 'bootstrap/dist/css/bootstrap.min.css';
import ColorSchemesExample from './components/NavComp';

const App = () => {
  return (
    <>
    <NavComp/>
    <Home/>
    <Footer/>
    </>
  )
}

export default App

