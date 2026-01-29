import React, { useState } from 'react';

// Admin Page - Admin dashboard for managing users and listings
function AdminPage({ user, allUsers, books, onUpdateUserRole, onDeleteUser, onDeleteBook, onUpdateBook, onNavigate }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingBook, setEditingBook] = useState(null);

  if (user?.role !== 'admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="text-gray-600 mb-8">You do not have permission to access this page.</p>
        <button onClick={() => onNavigate('browse')} className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700">
          Go to Browse
        </button>
      </div>
    );
  }

  const totalRevenue = allUsers.reduce((sum, u) => 
    sum + (u.transactions || []).reduce((tSum, t) => tSum + t.total, 0), 0
  );
  const totalTransactions = allUsers.reduce((sum, u) => 
    sum + (u.transactions || []).length, 0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
      
      {/* Tab Navigation */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        <button onClick={() => setActiveTab('dashboard')} className={`px-6 py-3 rounded-lg font-semibold ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
          Dashboard
        </button>
        <button onClick={() => setActiveTab('users')} className={`px-6 py-3 rounded-lg font-semibold ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
          Users
        </button>
        <button onClick={() => setActiveTab('listings')} className={`px-6 py-3 rounded-lg font-semibold ${activeTab === 'listings' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
          Listings
        </button>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-indigo-600">{allUsers.length}</div>
            <div className="text-gray-600">Total Users</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-green-600">R{totalRevenue.toFixed(2)}</div>
            <div className="text-gray-600">Total Revenue</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-purple-600">{books.length}</div>
            <div className="text-gray-600">Active Listings</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-orange-600">{totalTransactions}</div>
            <div className="text-gray-600">Transactions</div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {allUsers.map(u => (
                <tr key={u.id}>
                  <td className="px-6 py-4">{u.name}</td>
                  <td className="px-6 py-4">{u.email}</td>
                  <td className="px-6 py-4">
                    <select value={u.role} onChange={(e) => onUpdateUserRole(u.id, e.target.value)} className="px-3 py-1 border rounded">
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => onDeleteUser(u.id)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Listings Tab */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          {books.map(book => (
            <div key={book.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">{book.title}</h3>
                  <p className="text-sm text-gray-600">{book.author} - R{book.price}</p>
                </div>
                <button onClick={() => onDeleteBook(book.id)} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
