import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, LogOut, LayoutDashboard, Utensils, Settings, TrendingUp, DollarSign, ListOrdered, CheckCircle2, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RestaurantDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mocking restaurant ID 1 for now
  const restaurantId = 1;

  const fetchOrders = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/restaurants/${restaurantId}/orders`);
      if (!response.ok) throw new Error('Failed to fetch orders');
      const data = await response.json();
      setOrders(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Auto refresh
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8000/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!response.ok) throw new Error('Failed to update status');
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) {
      console.error("Failed to update status:", err);
      // Fallback or toast notification would be ideal here
      alert('Failed to update order status. Please try again.');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <nav className="bg-gray-900 text-white border-b border-gray-800 z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-white p-1.5 rounded-lg text-gray-900">
                <Store size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Restaurant<span className="text-gray-400">Portal</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold">
                  🍔
                </div>
                <span className="text-sm font-medium hidden sm:block">Burger Joint</span>
              </div>
              <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 transition-colors p-2 cursor-pointer">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-gray-300 hidden md:flex flex-col">
          <div className="p-4 space-y-1 flex-1">
            <Link to="/restaurant-dashboard" className="flex items-center gap-3 px-4 py-3 text-white bg-gray-800 rounded-xl font-medium transition-colors">
              <LayoutDashboard size={20} />
              Overview
            </Link>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-xl font-medium transition-colors cursor-pointer">
              <ListOrdered size={20} />
              Orders
              <span className="ml-auto bg-brand-500 text-white text-xs py-0.5 px-2 rounded-full">3</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-xl font-medium transition-colors cursor-pointer">
              <Utensils size={20} />
              Menu Items
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-xl font-medium transition-colors cursor-pointer">
              <Settings size={20} />
              Settings
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Manage Your Business</h1>
              <p className="text-gray-500 mt-1">Here is what's happening at your restaurant today.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Today's Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">$1,245.00</p>
                </div>
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                  <DollarSign size={24} />
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">42</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <ListOrdered size={24} />
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between sm:col-span-2 lg:col-span-1">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Conversion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">12.5%</p>
                </div>
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
              </div>
            </div>

            {/* Active Orders */}
            <h2 className="text-xl font-bold text-gray-900 mb-4">Active Orders</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                      <th className="p-4 font-medium">Order ID</th>
                      <th className="p-4 font-medium">Customer</th>
                      <th className="p-4 font-medium">Items</th>
                      <th className="p-4 font-medium">Total</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {isLoading ? (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-gray-500">Loading orders...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-red-500 bg-red-50 font-medium">Error: {error}</td>
                      </tr>
                    ) : orders.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-gray-500">No active orders yet.</td>
                      </tr>
                    ) : (
                      orders.filter(o => o.status === 'pending' || o.status === 'accepted').map((order) => (
                        <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                          <td className="p-4 font-medium text-gray-900">#ORD-{order.id}</td>
                          <td className="p-4 text-gray-600">{order.customer_name}</td>
                          <td className="p-4 text-gray-600 max-w-xs truncate" title={order.items_summary}>
                            {order.items_summary}
                          </td>
                          <td className="p-4 font-medium text-gray-900">${order.total_amount}</td>
                          <td className="p-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize 
                              ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4">
                            {order.status === 'pending' ? (
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => handleUpdateStatus(order.id, 'accepted')}
                                  className="text-white bg-brand-500 hover:bg-brand-600 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                                >
                                  <CheckCircle2 size={14} />
                                  Accept
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(order.id, 'rejected')}
                                  className="text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                                >
                                  <XCircle size={14} />
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <button 
                                onClick={() => handleUpdateStatus(order.id, 'completed')}
                                className="text-brand-600 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                              >
                                <CheckCircle2 size={14} />
                                Mark Ready
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RestaurantDashboard;
