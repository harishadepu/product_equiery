import React from 'react'
import {Route,Routes} from 'react-router-dom'
import ProductList from './components/ProductList'
import ProductDetails from './components/ProductDetails'
import AdminEnquiries from './components/AdminEnquiries'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<ProductList/>}/>
      <Route path='/products/:id' element={<ProductDetails/>}/>
      <Route path="/admin" element={<AdminEnquiries />} />
    </Routes>
  )
}

export default App