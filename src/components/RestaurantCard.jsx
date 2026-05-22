import React from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ id, name, category, imageUrl, rating, deliveryTime }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-100 transition-all duration-300 group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold text-gray-900">{rating}</span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{name}</h3>
            <p className="text-sm text-gray-500">{category}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-auto mb-5 text-sm text-gray-600 font-medium bg-gray-50 self-start px-3 py-1.5 rounded-lg">
          <Clock size={16} className="text-brand-500" />
          {deliveryTime}
        </div>
        
        <Link to={`/restaurant/${id}/menu`} className="w-full bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white py-2.5 rounded-xl font-semibold transition-colors flex items-center justify-center gap-1 group-hover:shadow-md">
          View Menu
          <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default RestaurantCard;
