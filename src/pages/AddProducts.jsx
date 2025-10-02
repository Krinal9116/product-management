import React from 'react'
import ProductForm from '../components/ProductForm.jsx'

export default function AddProduct() {
  return (
    <div className="container py-4">
      <h2 className="mb-3">Add New Product</h2>
      <ProductForm />
    </div>
  )
}
