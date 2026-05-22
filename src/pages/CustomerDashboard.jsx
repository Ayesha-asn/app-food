import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, LogOut, Home, Compass, User, Clock, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import RestaurantCard from '../components/RestaurantCard';

const CustomerDashboard = () => {
  const { logout } = useAuth();
  const { setIsCartOpen, cartItems } = useCart();
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/restaurants');
        if (!response.ok) {
          throw new Error('Failed to fetch restaurants');
        }
        const data = await response.json();
        setRestaurants(data);
      } catch (err) {
        console.error("Error fetching restaurants:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-100 z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-brand-500 p-1.5 rounded-lg text-white">
                <ShoppingBag size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Crave<span className="text-brand-500">Bite</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-brand-500 hover:bg-brand-50 rounded-full transition-colors cursor-pointer mr-2"
              >
                <ShoppingBag size={24} />
                {cartItems.length > 0 && (
                  <span className="absolute top-0 right-0 bg-brand-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                  JD
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block">John Doe</span>
              </div>
              <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors p-2 cursor-pointer">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col">
          <div className="p-4 space-y-1 flex-1">
            <Link to="/customer-dashboard" className="flex items-center gap-3 px-4 py-3 text-brand-600 bg-brand-50 rounded-xl font-medium transition-colors">
              <Home size={20} />
              Home
            </Link>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors cursor-pointer">
              <Compass size={20} />
              Discover
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors cursor-pointer">
              <Clock size={20} />
              Order History
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors cursor-pointer">
              <User size={20} />
              Profile
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Browse Local Flavors</h1>
              <p className="text-gray-500 mt-1">What are you craving today?</p>
            </div>

            {/* Quick Categories */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {['Pizza', 'Burger', 'Sushi', 'Healthy'].map((cat, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-brand-300 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center group-hover:bg-brand-500 transition-colors">
                    <span className="text-xl group-hover:scale-110 transition-transform">
                      {['🍕', '🍔', '🍣', '🥗'][i]}
                    </span>
                  </div>
                  <span className="font-medium text-gray-700">{cat}</span>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {[1, 2, 3].map((order, i) => (
                <div key={i} className={`p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${i !== 2 ? 'border-b border-gray-100' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                      {['🍔', '🍕', '🍱'][i]}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {['Burger King', 'Dominos Pizza', 'Sushi Palace'][i]}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {['12 May, 14:30', '10 May, 19:15', '05 May, 13:00'][i]} • {['$24.50', '$18.90', '$32.00'][i]}
                      </p>
                    </div>
                  </div>
                  <button className="text-sm font-medium text-brand-500 hover:text-brand-600 bg-brand-50 px-4 py-2 rounded-lg transition-colors whitespace-nowrap w-full sm:w-auto text-center">
                    Reorder
                  </button>
                </div>
              ))}
            </div>

            {/* Popular Restaurants Grid */}
            <div className="mt-12 mb-4 flex justify-between items-end">
              <h2 className="text-xl font-bold text-gray-900">Popular Near You</h2>
              <button className="text-sm font-medium text-brand-500 hover:text-brand-600 flex items-center gap-1 transition-colors cursor-pointer">
                See all <ChevronRight size={16} />
              </button>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center py-12">
                <div className="w-10 h-10 border-4 border-gray-200 border-t-brand-500 rounded-full animate-spin"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 text-red-500 p-6 rounded-2xl border border-red-100 text-center">
                <p className="font-semibold">Failed to load restaurants</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {restaurants.map((restaurant) => (
                  <RestaurantCard 
                    key={restaurant.id}
                    id={restaurant.id}
                    name={restaurant.name}
                    category={restaurant.category}
                    imageUrl={restaurant.image_url}
                    rating={restaurant.rating}
                    deliveryTime={restaurant.delivery_time}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboard;
