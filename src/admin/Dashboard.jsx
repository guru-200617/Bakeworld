import React, { useEffect, useState } from 'react'
import { Package, ShoppingBag, IndianRupee, Clock3, ChevronRight, ChevronDown } from 'lucide-react'
import { products } from '../data'
export default function Dashboard(){
  const [orders,setOrders]=useState(()=>JSON.parse(localStorage.getItem('rcw-orders')||'[]'))
  useEffect(()=>{
    const refresh=()=>setOrders(JSON.parse(localStorage.getItem('rcw-orders')||'[]'))
    window.addEventListener('storage',refresh)
    window.addEventListener('focus',refresh)
    return ()=>{window.removeEventListener('storage',refresh);window.removeEventListener('focus',refresh)}
  },[])
  const totalSales=orders.reduce((sum,order)=>sum+Number(order.total||0),0)
  const pendingOrders=orders.filter(order=>order.status==='Pending').length
  const rows=orders.slice(0,4)
  return <div className="admin-content">
      <h1 className="admin-title">ADMIN DASHBOARD OVERVIEW</h1>
      <div className="admin-overview">
        <section className="admin-stat-grid">
          <article className="admin-stat-card"><div><span>Total Orders</span><strong>{orders.length}</strong></div><div className="admin-stat-icon"><ShoppingBag/></div></article>
          <article className="admin-stat-card"><div><span>Total Sales</span><strong>₹{totalSales.toLocaleString('en-IN')}</strong></div><div className="admin-stat-icon"><IndianRupee/></div></article>
          <article className="admin-stat-card"><div><span>Pending Orders</span><strong>{pendingOrders}</strong></div><div className="admin-stat-icon"><Clock3/></div></article>
          <article className="admin-stat-card"><div><span>Products</span><strong>{products.length}</strong></div><div className="admin-stat-icon"><Package/></div></article>
        </section>
        <section className="admin-middle-grid">
          <article className="admin-panel-card recent-orders">
            <header><h2>Recent Orders</h2><button type="button">View All <ChevronRight/></button></header>
            <div className="admin-orders-table">
              <div className="admin-table-row admin-table-head"><span>ORDER ID</span><span>CUSTOMER</span><span>AMOUNT</span><span>STATUS</span></div>
              {rows.length?rows.map(order=><div className="admin-table-row" key={order.id}><b>{order.id}</b><span>{order.customer_name}</span><span>₹{Number(order.total||0).toLocaleString('en-IN')}</span><em className={`status-${String(order.status||'Pending').toLowerCase().replaceAll(' ','-')}`}>{order.status||'Pending'}</em></div>):<div className="admin-empty-state">No orders yet</div>}
            </div>
          </article>
          <article className="admin-panel-card sales-overview">
            <header><h2>Sales Overview</h2><button type="button">This Week <ChevronDown/></button></header>
            <div className="sales-chart">
              {orders.length?<div className="admin-sales-live">₹{totalSales.toLocaleString('en-IN')} total sales</div>:<div className="admin-empty-state">No sales data yet</div>}
            </div>
          </article>
        </section>
      </div>
  </div>
}
