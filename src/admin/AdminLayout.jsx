import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, ClipboardList, Package, Grid3X3, UserRound, MessageCircleMore, ChartNoAxesColumn, Settings, LogOut, Menu, X } from 'lucide-react'

const items = [
  [LayoutDashboard, 'Dashboard', '/admin'],
  [ClipboardList, 'Orders', '/admin/orders'],
  [Package, 'Products', '/admin/products'],
  [Grid3X3, 'Categories', '/admin/products', true],
  [UserRound, 'Customers', '/admin', true],
  [MessageCircleMore, 'Reviews', '/admin', true],
  [ChartNoAxesColumn, 'Reports', '/admin', true],
  [Settings, 'Settings', '/admin', true]
]

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const drawer = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => { drawer.current.close() }, [location])
  useEffect(() => {
    const desktop = matchMedia('(min-width: 769px)')
    const close = () => drawer.current.close()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  function logout() {
    sessionStorage.removeItem('rcw-admin-session')
    navigate('/admin/login', { replace: true })
  }

  const navigation = <>
    <nav aria-label="Admin">
      {items.map(([Icon, label, to, alias]) => {
        const Item = alias ? Link : NavLink
        return <Item key={label} to={to} {...(!alias && { end: true })} className="admin-nav-item" aria-label={label} title={label}>
          <Icon/><span>{label}</span>
        </Item>
      })}
    </nav>
    <button className="admin-nav-item admin-logout-item" title="Logout" aria-label="Logout" onClick={logout}><LogOut/><span>Logout</span></button>
  </>

  return <div className={`admin-dashboard${collapsed ? ' collapsed' : ''}`}>
    <aside className="admin-sidebar">
      <button className="admin-toggle" aria-label="Toggle sidebar" aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}><Menu/></button>
      {navigation}
    </aside>
    <button className="admin-toggle drawer-open" aria-label="Open menu" onClick={() => drawer.current.showModal()}><Menu/></button>
    <dialog ref={drawer} aria-label="Admin menu" onClick={event => {
      if (event.clientX > event.currentTarget.getBoundingClientRect().right) drawer.current.close()
    }}>
      <div className="admin-sidebar">
        <button className="admin-toggle" aria-label="Close menu" onClick={() => drawer.current.close()}><X/></button>
        {navigation}
      </div>
    </dialog>
    <div className="admin-workspace"><Outlet/></div>
  </div>
}
