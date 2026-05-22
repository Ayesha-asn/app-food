import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ShoppingBag, ArrowRight, Store, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer' // Simulated role for routing since there is no backend
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call and login processing
      setTimeout(() => {
        setIsSubmitting(false);
        // Log the user in via context
        login({ email: formData.email, role: formData.role });
        
        // Role-based routing
        if (formData.role === 'customer') {
          navigate('/customer-dashboard');
        } else if (formData.role === 'restaurant') {
          navigate('/restaurant-dashboard');
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-500 rounded-b-[100px] sm:rounded-b-[200px] z-0"></div>
      
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl z-10 overflow-hidden border border-gray-100">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-500 p-2 rounded-xl text-white">
                <ShoppingBag size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                Crave<span className="text-brand-500">Bite</span>
              </span>
            </Link>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-center text-gray-500 mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-3 border ${errors.email ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 focus:ring-brand-500 focus:border-brand-500'} rounded-xl bg-gray-50 focus:bg-white transition-colors outline-none`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <a href="#" className="text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors">Forgot password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-3 border ${errors.password ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 focus:ring-brand-500 focus:border-brand-500'} rounded-xl bg-gray-50 focus:bg-white transition-colors outline-none`}
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
            </div>

            {/* Simulated Role Selection for Demo */}
            <div className="pt-2">
              <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Demo: Simulate login as</label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`cursor-pointer border rounded-lg p-2 flex items-center justify-center gap-2 transition-all ${formData.role === 'customer' ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm ring-1 ring-brand-500' : 'border-gray-200 hover:bg-gray-50 text-gray-600'}`}>
                  <input
                    type="radio"
                    name="role"
                    value="customer"
                    checked={formData.role === 'customer'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <UserCircle size={16} />
                  <span className="font-medium text-xs">Customer</span>
                </label>
                
                <label className={`cursor-pointer border rounded-lg p-2 flex items-center justify-center gap-2 transition-all ${formData.role === 'restaurant' ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm ring-1 ring-brand-500' : 'border-gray-200 hover:bg-gray-50 text-gray-600'}`}>
                  <input
                    type="radio"
                    name="role"
                    value="restaurant"
                    checked={formData.role === 'restaurant'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <Store size={16} />
                  <span className="font-medium text-xs">Restaurant</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-8">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-brand-500 hover:text-brand-600 transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
