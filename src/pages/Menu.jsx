import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const { addToCart, setIsCartOpen, cartItems } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/restaurants/${id}/menu`);
        if (!response.ok) {
          throw new Error('Failed to fetch menu items');
        }
        const data = await response.json();
        setMenuItems(data);
      } catch (err) {
        console.error("Error fetching menu:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-100 z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/customer-dashboard')}
                className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
              >
                <ArrowLeft size={24} />
              </button>
              <div className="flex items-center gap-2">
                <div className="bg-brand-500 p-1.5 rounded-lg text-white">
                  <ShoppingBag size={20} strokeWidth={2.5} />
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-900">
                  Crave<span className="text-brand-500">Bite</span>
                </span>
              </div>
            </div>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-brand-500 hover:bg-brand-50 rounded-full transition-colors cursor-pointer"
            >
              <ShoppingBag size={24} />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-brand-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Restaurant Menu</h1>
          <p className="text-gray-500 mt-1">Discover our delicious offerings</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-brand-500 rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-500 p-6 rounded-2xl border border-red-100 text-center">
            <p className="font-semibold">Failed to load menu items</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">No menu items found for this restaurant.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-100 transition-all duration-300 group flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image_url} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                    <span className="font-bold text-gray-900">{item.price}</span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-500 text-sm mb-6 flex-1">{item.description}</p>
                  
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 group-hover:shadow-md cursor-pointer"
                  >
                    <Plus size={20} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Menu;
