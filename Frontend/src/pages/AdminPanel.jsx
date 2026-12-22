import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const loadUsers = async () => {
    try {
      const data = await apiRequest('/admin/users');
      setUsers(data.users);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const changeRole = async (id, role) => {
    setBusyId(id);
    setError('');
    try {
      const data = await apiRequest(`/admin/users/${id}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role })
      });
      setUsers((current) => current.map((user) => user.id === id ? data.user : user));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyId('');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    setBusyId(id);
    setError('');
    try {
      await apiRequest(`/admin/users/${id}`, { method: 'DELETE' });
      setUsers((current) => current.filter((user) => user.id !== id));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Administration</span>
          <h1>User management</h1>
          <p>Review accounts and control role-based access.</p>
        </div>
      </div>
      {error && <div className="alert">{error}</div>}
      <section className="table-card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      value={user.role}
                      disabled={busyId === user.id}
                      onChange={(event) => changeRole(user.id, event.target.value)}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="button button-danger"
                      disabled={busyId === user.id}
                      onClick={() => deleteUser(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
