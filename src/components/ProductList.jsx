import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/productSlice'
import ProductItem from './ProductItem'

export default function ProductList() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector((s) => s.products)

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('')

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const categories = ['All', ...new Set(items.map((p) => p.category))]

  const filtered = items
    .filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
    .filter(p => category === 'All' ? true : p.category === category)
    .sort((a,b) => {
      if(sort==='low') return a.price - b.price
      if(sort==='high') return b.price - a.price
      return 0
    })

  return (
    <div className="container py-4">
      <div className="row mb-3 g-2 align-items-center">
        <div className="col-md-4">
          <input className="form-control" placeholder="Search by title..." value={query} onChange={e=>setQuery(e.target.value)} />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={category} onChange={e=>setCategory(e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="">Sort by price</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </select>
        </div>
      </div>

      {loading ? <div className="text-center">Loading...</div> : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {filtered.map(p => (
            <div key={p.id} className="col">
              <ProductItem product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
