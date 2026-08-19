import { useState, useEffect } from 'react'
import NavigationBar from './components/NavigationBar';
import Products from './components/Products';
import { Route, Routes } from 'react-router-dom';
import ProductCard from './components/ProductCard';
import AboutUs from './components/AboutUs';

function App() {
  return (
    <>
      <NavigationBar />

      <Routes>
        <Route path='/' element={ <Products /> }/>
        <Route path='/products/:id' element={ <ProductCard />}/>
        <Route path='/aboutus' element={ <AboutUs />}/>
        <Route path='*' element={<h1>404</h1>}/>
      </Routes>
    </>
  )
}

export default App
