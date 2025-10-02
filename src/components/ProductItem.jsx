import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteProduct, updateProduct } from '../redux/productSlice'
// import ProductForm from './ProductForm'

export default function ProductItem({ product }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)

  const handleDelete = () => {
    if(confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(product.id))
    }
  }

  const handleUpdate = async (values) => {
    await dispatch(updateProduct({...values, id: product.id}))
    setEditing(false)
  }

  return (
    <div className="card h-100 shadow-sm">
      <img src={product.image} className="card-img-top" style={{height:200, objectFit:'cover'}} alt={product.title}/>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{product.title}</h5>
        <p className="card-text text-muted">Category: {product.category}</p>
        <p className="card-text fw-semibold">₹{product.price}</p>
        <div className="mt-auto d-flex gap-2">
          <button className="btn btn-primary btn-sm w-50" onClick={()=>setEditing(true)}>Edit</button>
          <button className="btn btn-danger btn-sm w-50" onClick={handleDelete}>Delete</button>
        </div>
      </div>

      {editing && (
        <div className="card-footer">
          <ProductForm initial={product} onFinish={handleUpdate} onCancel={()=>setEditing(false)} />
        </div>
      )}
    </div>
  )
}
