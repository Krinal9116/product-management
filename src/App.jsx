import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import Login from './pages/Login'
import PrivateRoute from './components/PrivateRoute'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route path="/products" element={
          <PrivateRoute><ProductList /></PrivateRoute>
        } />

        <Route path="/add" element={
          <PrivateRoute><div className="container container-card"><h3>Add Product</h3><ProductForm /></div></PrivateRoute>
        } />

        <Route path="*" element={<div className="container"><h3>Not Found</h3></div>} />
      </Routes>
    </>
  )
}


// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Navbar from './components/Navbar.jsx'
// import Home from './pages/Home.jsx'
// import Login from './pages/Login.jsx'
// import Products from './pages/Products.jsx'
// import PrivateRoute from './routes/PrivateRoute.jsx'

// export default function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/products" element={<PrivateRoute><Products /></PrivateRoute>} />
//         <Route path="/add" element={<PrivateRoute><AddProduct /></PrivateRoute>} />
//       </Routes>
//     </>
//   )
// }
