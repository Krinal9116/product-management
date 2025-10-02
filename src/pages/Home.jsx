import React from 'react'

export default function Home() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 fw-bold">Product Management App</h1>
      <p className="lead text-secondary">Manage your products efficiently — add, edit, delete, search, sort, and filter with ease.</p>
      <div className="mt-4">
        <img src="https://images.unsplash.com/photo-1591012309520-d17391c7a438?auto=format&fit=crop&w=1200&q=80" className="img-fluid rounded shadow" alt="Products"/>
      </div>
    </div>
  )
}
