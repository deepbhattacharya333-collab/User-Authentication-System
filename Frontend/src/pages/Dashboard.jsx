import React from 'react';
import { useAuth } from '../context/AuthContext';

export function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Hello, {user.name}</h1>
          <p>Your account is secure and your session is active.</p>
        </div>
        <span className={`badge ${user.role === 'admin' ? 'badge-admin' : ''}`}>
          {user.role}
        </span>
      </div>
      <section className="profile-card">
        <h2>Account details</h2>
        <dl>
          <div><dt>Name</dt><dd>{user.name}</dd></div>
          <div><dt>Email</dt><dd>{user.email}</dd></div>
          <div><dt>Role</dt><dd>{user.role}</dd></div>
          <div><dt>Member since</dt><dd>{new Date(user.createdAt).toLocaleDateString()}</dd></div>
        </dl>
      </section>
    </div>
  );
}
