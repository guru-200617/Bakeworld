import React, { useState } from 'react'
import { products, money } from '../data'
import { getProductAvailability, saveProductAvailability } from '../services/productAvailability'

export default function Products() {
  const [availability, setAvailability] = useState(getProductAvailability)

  function toggleAvailability(productId) {
    setAvailability(current => {
      const next = { ...current, [productId]: current[productId] === false }
      saveProductAvailability(next)
      return next
    })
  }

  return <div className="page-shell admin-shell">
    <div className="page-title"><span>STORE MANAGEMENT</span><h1>Products</h1><p>Manage which products are available in your shop.</p></div>
    <div className="admin-panel">
      <div className="admin-table-head"><h2>Product Catalogue</h2><span>{products.length} products</span></div>
      {products.map(product => {
        const available = availability[product.id] !== false
        return <div className="product-admin-row" key={product.id}>
          <img src={product.image} alt=""/>
          <div><b>{product.name}</b><small>{product.category}</small></div>
          <strong>{money(product.price)}</strong>
          <span className={available ? 'available' : 'unavailable'}>{available ? 'Available' : 'Unavailable'}</span>
          <button
            type="button"
            className={`availability-toggle${available ? ' is-available' : ''}`}
            role="switch"
            aria-checked={available}
            aria-label={`${product.name} availability`}
            onClick={() => toggleAvailability(product.id)}
          ><span/></button>
        </div>
      })}
    </div>
    <p className="muted admin-hint">Availability changes are saved in this browser and immediately affect the customer-facing product listings.</p>
  </div>
}