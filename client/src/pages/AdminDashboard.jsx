import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Users, BarChart3, Search, Heart, Trash2, Shield, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, analyticsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/analytics')
      ]);
      setUsers(usersRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      setError('Failed to fetch admin data. Make sure you have admin privileges.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.put(`/admin/users/${userId}/role`, { role: newRole });
      setUsers(users.map(u => u._id === userId ? { ...u, role: newRole } : u));
    } catch (err) {
      alert('Failed to update role');
      console.error(err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user and all their data?')) {
      try {
        await api.delete(`/admin/users/${userId}`);
        setUsers(users.filter(u => u._id !== userId));
      } catch (err) {
        alert('Failed to delete user');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-xl animate-pulse">Loading Admin Dashboard...</div>;
  }

  if (error) {
    return (
      <div className="bg-red-500/20 border border-red-500 text-red-700 dark:text-red-300 p-4 rounded-xl text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center gap-3 mb-8">
        <ShieldAlert className="w-8 h-8 text-blue-500" />
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>

      {/* Analytics Section */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glassmorphism p-6 rounded-2xl flex items-center gap-4">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-500">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold">{analytics.totalUsers}</p>
            </div>
          </div>
          
          <div className="glassmorphism p-6 rounded-2xl flex items-center gap-4">
            <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-xl text-purple-500">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Total Searches</p>
              <p className="text-3xl font-bold">{analytics.totalSearches}</p>
            </div>
          </div>

          <div className="glassmorphism p-6 rounded-2xl flex items-center gap-4">
            <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-xl text-red-500">
              <Heart className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Total Favorites</p>
              <p className="text-3xl font-bold">{analytics.totalFavorites}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glassmorphism p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Users className="w-5 h-5" /> Manage Users
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="pb-3 font-semibold">Name</th>
                  <th className="pb-3 font-semibold">Email</th>
                  <th className="pb-3 font-semibold">Role</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                    <td className="py-4">{u.name}</td>
                    <td className="py-4 text-slate-500">{u.email}</td>
                    <td className ="py-4">
                      <select
                        value={u.role || 'user'}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        disabled={u._id === user.id} // prevent self demotion easily
                        className="bg-black border border-slate-300 dark:border-slate-600 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        disabled={u._id === user.id}
                        className={`p-2 rounded-lg transition ${u._id === user.id ? 'opacity-50 cursor-not-allowed' : 'text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10'}`}
                        title="Delete User"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glassmorphism p-6 rounded-2xl h-fit">
           <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" /> Top Searched Cities
          </h2>
          {analytics && analytics.topSearchedCities.length > 0 ? (
            <ul className="space-y-4">
              {analytics.topSearchedCities.map((city, idx) => (
                <li key={idx} className="flex justify-between items-center p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700">
                  <span className="font-medium">{city._id}</span>
                  <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 py-1 px-3 rounded-full text-xs font-bold">
                    {city.count} searches
                  </span>
                </li>
              ))}
            </ul>
          ) : (
             <p className="text-slate-500">No search data available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
