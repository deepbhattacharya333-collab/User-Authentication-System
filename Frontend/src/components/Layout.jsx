import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/dashboard">AuthFlow</Link>
        <nav>
          <Link to="/dashboard">Dashboard</Link>
          {user?.role === 'admin' && <Link to="/admin">Admin panel</Link>}
          <button className="button button-ghost" onClick={logout}>Log out</button>
        </nav>
      </header>
      <main><Outlet /></main>
    </div>
  );
}
