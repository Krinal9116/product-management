import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addProduct } from '../redux/productSlice.js'

export default function ProductForm({ initial=null, onFinish, onCancel }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({
    title: initial?.title || '',
    price: initial?.price || '',
    image: initial?.image || '',
    category: initial?.category || '',
  })
  const [error, setError] = useState('')

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value})

  const handleSubmit = async e => {
    e.preventDefault()
    if(!form.title || !form.price || !form.image || !form.category){
      setError('Please fill all fields')
      return
    }
    setError('')
    if(initial){ onFinish({...form}) }
    else { await dispatch(addProduct({...form, price:Number(form.price)})) }
  }

  return (
    <form onSubmit={handleSubmit} className="p-2">
      {error && <div className="alert alert-danger">{error}</div>}
      <input name="title" value={form.title} onChange={handleChange} className="form-control mb-2" placeholder="Title" />
      <div className="mb-2 d-flex gap-2">
        <input name="price" value={form.price} onChange={handleChange} className="form-control" placeholder="Price" />
        <input name="category" value={form.category} onChange={handleChange} className="form-control" placeholder="Category" />
      </div>
      <input name="image" value={form.image} onChange={handleChange} className="form-control mb-2" placeholder="Image URL" />
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-success btn-sm">{initial?'Save':'Add Product'}</button>
        {onCancel && <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
